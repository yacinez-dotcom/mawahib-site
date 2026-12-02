# Rapport de vérification — Ṣalāt, unité 83 refaite (sal-01-01-12 à -15b)

Date : 2026-12-01. Fichier : `data/lecons/sal/sal-01-p2.js` v2.1r (6 fiches ajoutées à la suite de l'unité 82, entre les marques `/* FIN-UNITE-82 */` et `/* FIN-UNITE-83 */` ; partie complète : 12 fiches, ≈ 125 Ko).

La v2.1 d'origine est perdue. Les six fiches ont été réécrites à partir des sources relues sur Shamela. Le rapport d'origine (`sal-01-unite83.md`) a servi de guide : mêmes fiches, mêmes statuts, mêmes alertes.

L'audit des n° 744 à 769, première partie de l'unité 83 d'origine, n'est pas refait : ses résultats sont déjà reportés dans `sal-01-p1.js` v1.1r (unités 80 et 81 refaites) et dans les fiches 07 à 11b (unité 82 refaite).

Aucun autre fichier de données ne change :
- `plan.js` v1.91 porte déjà les six fiches, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p3.js` v1.15 contient déjà les 4 termes de l'unité ;
- `manifeste.js` v1.43 déclare déjà `sal-01-p2.js`.

## Unité

Le texte va de « ص (وَإِنْ شَكَّ فِي دُخُولِ الْوَقْتِ …) » (Shamela 569/404) jusqu'avant « ص (وَأَثِمَ إلَّا لِعُذْرٍ) » (569/408). Cela correspond à Mawāhib, t. 1, p. 405–409.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 181–183 (21604/180–182).
- Témoins : le Mukhtaṣar seul (11355, p. 27) ; Ibn Ghāzī (14605/51) ; Ibn ʿArafa (16968/137–139) ; Minaḥ (21614/174–176) ; at-Tawḍīḥ, cité par al-Ḥaṭṭāb.

| Fiche | Contenu |
|---|---|
| 12 | le doute sur l'entrée du temps ; le temps couvert |
| 13 | le temps de nécessité : limites, péché, les quatre dernières rakʿas du ʿaṣr |
| 14a | la rakʿa qui fait atteindre le temps et sa mesure (remarques 1 à 4 d'al-Ḥaṭṭāb) |
| 14b | les règles liées à une rakʿa (remarque 5 : la liste d'« un maître », complétée par al-Ḥaṭṭāb) |
| 15 | « وَالْكُلُّ أَدَاءٌ » ; suivre l'imam dans la partie faite hors du temps |
| 15b | « وَالظُّهْرَانِ وَالْعِشَاءَانِ بِفَضْلِ رَكْعَةٍ … », segment absent du « ص », d'après al-Dardīr (`ref` sur al-Dardīr) |

## Vérification (étape 6)

**1. Traçabilité.** La partie entière compte 315 fragments arabes (`frags.py`, maxmots 21), titre du bāb compris. Le contrôle par empreintes porte sur 39 pages : 569/380 et 399–409, 21604/177–182, 11355/27, 91/213–215, 14605/51–52, 16968/133–139, 21614/172–176 et 14442/262–264. Il les retrouve **tous les 315**.

Le premier passage en a manqué un, en 15 : une lecture proposée (« وَ[لَوْ] أَنَّهَا », n° 773) avait été mise entre « ». Elle est maintenant donnée hors guillemets, comme lecture proposée sans témoin.

Relecture contradictoire des affirmations françaises. Deux retouches :
- 14a : l'hésitation d'al-Lakhmī porte, selon al-Ḥaṭṭāb, sur l'avis qui n'impose la Fātiḥa que dans une rakʿa ; at-Tawḍīḥ dit « dans la plupart des rakʿas », et al-Ḥaṭṭāb le corrige ;
- 14b : « وَهَذِهِ الْأَحْكَامُ الثَّلَاثَةُ لَمْ يَذْكُرْهَا الْمُصَنِّفُ » : Khalīl ne mentionne pas les règles dix à douze (et non « ici » seulement).

**2. Attributions.**
- 12 : la distinction entre les prières qui partagent le temps de la précédente et les autres est d'al-Ḥaṭṭāb lui-même, après la citation de Zarrūq close par « انْتَهَى » ; d'où `tarjih_hattab`.
- 14a : al-Ikmāl est cité sous son titre, sans nom d'auteur, comme dans le texte.
- 14b : la liste est d'« un maître » (« بَعْضُ الشُّيُوخِ ») cité par al-Jazūlī et Yūsuf ibn ʿUmar. La fin de la citation n'est pas marquée : les règles un à neuf sont rapportées au maître, les suivantes à al-Ḥaṭṭāb et à ses sources (alerte).
- 15 : al-Dasūqī dit l'avis de Saḥnūn retenu par « ح », et Minaḥ par « الْحَطّ ». Dans Mawāhib, al-Ḥaṭṭāb ne fait que rapporter al-Muntaqā et Ibn Qaddāḥ (n° 774) ; `tarjih_hattab` vide.

**3. Statuts.**
- « mashhur » seulement où le texte dit « الْمَشْهُورُ » : 14a (Ibn al-Qāsim) ; 15 (Khalīl et Ḥulūlū, d'après Ḥulūlū) ;
- 13 : la riwāya de ʿĪsā, dite « الْمَشْهُورَ » par al-Bunānī, et celle de Yaḥyā, dite « الْمُعْتَمَدُ » par al-ʿAdawī, restent en « non_precise », la question n'étant pas tranchée (comme à l'origine) ;
- les avis contraires sont en « qawl » ;
- aucun « rajih » dans ces fiches.

Tarjīḥ d'al-Ḥaṭṭāb :
- 12 : le temps couvert (« فَلَا يُصَلِّيهَا حَتَّى يَتَحَقَّقَ دُخُولَ الْوَقْتِ ») ;
- 13 : la formule de Khalīl « أَحْسَنُ مِنْ قَوْلِ ابْنِ الْحَاجِبِ » ;
- 14a : la sourate de la seconde rakʿa (« وَهَذَا هُوَ الظَّاهِرُ عِنْدِي ») ; le reste « تَخْرِيجٌ لَا يُعْمَلُ بِهِ ».

**4. Croisement (al-Dardīr / al-Dasūqī).**
- **Muʿtamad confirmé** pour 12 (al-Dasūqī : « وَهُوَ الْمُعْتَمَدُ »), 13 (limites et péché), 14a, 15 (pour la règle du matn) et 15b (« فَعَلَى الْمَذْهَبِ »).
- **Confirmé en partie** pour 14b : les règles du voyage, du groupe et du vendredi seront croisées dans leurs chapitres.
- **Divergence** — 15b : le sens de « كَحَاضِرٍ سَافَرَ وَقَادِمٍ ». C'est un exemple fautif pour al-Dardīr, une comparaison pour al-Dasūqī, d'après al-Bunānī, al-Mawwāq et Minaḥ.
- **Points à comparer** :
  - 12 : le temps couvert (distinction d'al-Ḥaṭṭāb) ;
  - 13 : les quatre dernières rakʿas du ʿaṣr (Yaḥyā ou ʿĪsā), non tranché ;
  - 14a : la Fātiḥa dans la mesure de la rakʿa ;
  - 15 : la femme qui a ses règles dans la partie faite hors du temps ; suivre l'imam dans cette partie. Al-Dardīr expose d'abord un accomplissement « réel », puis retient « وَالتَّحْقِيقُ أَنَّهَا أَدَاءٌ حُكْمًا ».
- **Concordances** : 12 (le doute et l'opinion faible) ; 13 (le sens de « nécessité ») ; 14a (contre Ashhab ; la sourate ; le temps choisi atteint par une rakʿa) ; 14b (l'excuse qui cesse).

Toutes les mentions de « ح » et de « خِلَافًا لِـ » des pages 21604/180–182 ont été relevées :
- « خِلَافًا لِمَنْ قَالَ بِعَدَمِ الْإِجْزَاءِ » et « خِلَافًا لِمَنْ قَالَ إذَا طَرَأَ الشَّكُّ » (12) ;
- « خِلَافًا لِأَشْهَبَ » (14a) ;
- « وَحِّ » (15) ;
- « خِلَافًا لِابْنِ عَبْدِ الْحَكَمِ وَسَحْنُونٍ » (15b).

**5. Langue.**
- Matn de 13 d'après Mawāhib (« فِي الصُّبْحِ ») ; al-Dardīr imprime « فِي التَّصْحِيحِ » (n° 772).
- Matn de 15b d'après al-Dardīr, « بِفَضْلِ » ; le Mukhtaṣar seul porte « بفصل » (n° 777). Minaḥ porte aussi « بِفَضْلِ », p. 175 (le rapport d'origine indiquait p. 176).
- Observation nouvelle, sans effet : Ibn ʿArafa (16968/137) imprime « الاخيتاري » ; notée dans les alertes de 13, sans numéro d'anomalie (à numéroter lors de la fusion de `anomalies-textes-2.md`).
- Les 4 termes de l'unité sont repris tels quels de `glossaire-p3.js`. Les fiches citent aussi des termes déjà définis : « شَكّ », « ظَنّ » (12) ; « الْوَقْتُ الضَّرُورِيُّ », « الظُّهْرَانِ », « الْعِشَاءَانِ » (13, 15b) ; « رَكْعَة » (14a, 14b) ; « أَدَاء », « قَضَاء » (15). Aucun ajout au glossaire.

**6. Compréhension.** Les six règles pratiques se lisent seules. Celle de 15 signale que l'avis cité est le plus répandu ; celle de 15b donne le calcul en une phrase.

**Résultat.** Les six fiches sont `verifie`. Alertes :
- précisés : n° 771, 772, 773, 774, 775, 777 ;
- limite du texte : n° 776, et la fin de la liste d'« un maître » (14b) ;
- non résolu, sans effet sur la règle et non utilisé : n° 770.

## Quiz

24 questions, une mise en situation par fiche.

| Fiche | Positions |
|---|---|
| 12 | A-D-B-C |
| 13 | D-A-C-B |
| 14a | C-B-A-D |
| 14b | A-C-B-D |
| 15 | B-D-A-C |
| 15b | D-A-B-C |

- Unité : A 6 | B 6 | C 6 | D 6. Partie complète : A 12 | B 12 | C 12 | D 12.
- La première réponse est A, après la dernière de 11b (B). La dernière est C, comme à l'origine ; la première de sal-01-p3 (16) est B.
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante, de sal-01-p1 à sal-01-p3 (script `node -e`).
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/sal/sal-01-p2.js` : sans erreur. Taille : ≈ 125 Ko (< 200 Ko).
- `verif.js` (trois glossaires, sal-01-p1.js et sal-01-p2.js) : 24 fiches, 0 erreur, 0 doublon, 1 288 termes.
- Plan : les douze fiches de la partie sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 687 | B 687 | C 687 | D 687. Sur le cours complet : A 689 | B 689 | C 689 | D 689 une fois tous les fichiers présents (corrigé à l'unité 90 refaite : le total de 720 repris des rapports précédents était faux).
- `controle_site.py` sur une copie complète du site :
  - 675 fiches et 1 288 termes chargés ; 0 erreur du socle, 0 anomalie ;
  - rendu de sal-01-01-10 à -19 (19 fiches, dont les six de l'unité) : aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- `sal-01-p2.js` est complet. Il reste à refaire la synthèse du faṣl (`sal-01-01-syn`, unité 90, dans `sal-01-p4.js` v4.3).

## Ligne de journal (à reporter dans `docs/changelog-2.md`)

2026-12-01 — Unité 83 refaite : sal-01-01-12, -13, -14a, -14b, -15, -15b (Mawāhib, t. 1, p. 405–409 ; al-Dardīr / al-Dasūqī, t. 1, p. 181–183), à la suite dans `data/lecons/sal/sal-01-p2.js` v2.1r ; 15b d'après al-Dardīr (n° 776) ; citations 315 sur 315 pour toute la partie ; plan, glossaires et manifeste inchangés.

## État (fin de l'unité 83 refaite)

```
ÉTAT DU PROJET — 2026-12-01 (unité 83 refaite)
Site : B0–B8 ✓ (déploiement reporté) ; contrat v1.15
Cours : Module 0 ✓ | tah-01 achevé et vérifié | sal-01 rédigé jusqu'à l'unité 98
Reprise des unités perdues : 72 à 83 refaites ; 84 à 89 récupérées (sal-01-p3 v3.3, sal-01-p4 v4.2) ;
        reste la synthèse de l'unité 90
Données : plan.js v1.91 | sal-01-p1.js v1.1r | sal-01-p2.js v2.1r (complet) | sal-01-p4.js v4.2 (synthèse à refaire)
          | glossaire-p2.js v1.84 | glossaire-p3.js v1.15 | manifeste.js v1.43
Quiz : fichiers présents A 687 | B 687 | C 687 | D 687 ; cours complet A 689 | B 689 | C 689 | D 689 (corrigé)
Prochaine unité : 90 refaite = synthèse sal-01-01-syn (8 questions, d'après sal-01-unite90.md),
        à la suite dans sal-01-p4.js (v4.3) ; toutes les fiches du faṣl sont désormais disponibles pour la contrôler
Textes attendus : aucun (sources lues sur Shamela par Claude)
```
