# Rapport de vérification — Ṣalāt, unité 82 refaite (sal-01-01-07 à -11b)

Date : 2026-12-01. Fichier : `data/lecons/sal/sal-01-p2.js` v2.0r (nouvelle partie, 6 fiches, ≈ 65 Ko).

La v2.0 d'origine et la v2.1 (unité 83) sont perdues. Les six fiches ont été réécrites à partir des sources relues sur Shamela. Le rapport d'origine (`sal-01-unite82.md`) a servi de guide : mêmes fiches, mêmes statuts, mêmes alertes.

Les résultats de l'audit de l'unité 83 qui visaient ces fiches sont déjà intégrés :
- n° 758, 759, 763 et 769 : « Audit (unité 83) : toujours non résolu », avec les témoins consultés ;
- n° 761 : précisé d'après Minaḥ (21614/172) ;
- n° 762 : corrigé d'après at-Tawḍīḥ (14442/263–264) ;
- compléments tirés des nouveaux témoins (Ibn ʿArafa, Minaḥ, at-Tawḍīḥ) dans `tanbihat`, `aqwal` et `divergences`.

Aucun autre fichier de données ne change :
- `plan.js` v1.91 porte déjà les six fiches, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p3.js` v1.15 contient déjà les 10 termes de l'unité ;
- `manifeste.js` v1.43 déclare déjà `sal-01-p2.js`.

## Unité

Le texte va de « ص (وَإِنْ مَاتَ وَسَطَ الْوَقْتِ …) » (Shamela 569/400) jusqu'avant « ص (وَإِنْ شَكَّ فِي دُخُولِ الْوَقْتِ …) » (569/404). Cela correspond à Mawāhib, t. 1, p. 401–405.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 179–181 (21604/178–180).
- Témoins : le Mukhtaṣar seul (11355, p. 27) ; Ibn Ghāzī (14605/51–52) ; al-Kharashī et al-ʿAdawī (91/213–215) ; Ibn ʿArafa (16968/133–138) ; Minaḥ (21614/172) ; at-Tawḍīḥ (14442/262–264).

| Fiche | Contenu |
|---|---|
| 07 | mourir pendant le temps sans avoir prié ; l'exception de qui pensait mourir |
| 08 | le mieux pour qui prie seul (et pour le groupe qui n'attend personne) : le début du temps ; priorité relative |
| 09 | prier seul au début vaut mieux qu'en groupe à la fin ; refaire la prière avec le groupe |
| 10 | le groupe avance toutes les prières sauf le ẓuhr, retardé d'un quart de qāma ; pas le vendredi |
| 11 | le retard pour la forte chaleur (ibrād) et sa mesure |
| 11b | « وَفِيهَا نَدْبُ تَأْخِيرِ الْعِشَاءِ قَلِيلًا », segment absent du « ص », d'après al-Dardīr (`ref` sur al-Dardīr) |

## Vérification (étape 6)

**1. Traçabilité.** Les fiches contiennent 176 fragments arabes (`frags.py`, maxmots 21), titre du bāb compris. Le contrôle par empreintes porte sur 29 pages : 569/380 et 399–405, 21604/177–181, 11355/27, 91/213–215, 14605/51–52, 16968/133–138, 21614/172 et 14442/262–264. Il les retrouve **tous les 176**.

Le premier passage en a manqué un, en 07 : « … وَإِلَّا سَقَطَتْ كَمَا تَقَدَّمَ ». Sur Shamela, « تَقَدَّمَ » est collé au mot suivant (« تَقَدَّمَوَلَمَّا »). La citation a été coupée après « سَقَطَتْ ». De même, en 11, la citation d'al-Dardīr s'arrête avant « غَيْرَهَافَيُنْدَبُ ».

Relecture contradictoire des affirmations françaises. Trois retouches :
- 08 : le sens de l'isfār (« prier quand l'aube est nette ») est donné après la citation de ʿAbd al-Wahhāb, et non attribué à lui ;
- 09 : la restriction au temps large (« لَا إنْ ضَاقَ كَالْمَغْرِبِ ») appartient à l'objection d'Ibn Marzūq, telle qu'al-Dasūqī l'explique ;
- 10 : « ابْنُ الْقَاسِمِ ذَكَرْتُهُ لِمَالِكٍ » : c'est Ibn al-Qāsim qui en parle à Mālik.

**2. Attributions.** Chaque avis est rattaché à l'auteur que nomme le texte. Cas signalés :
- 07 : le passage sans début marqué, de « لَا يُقَالُ » à « انْتَهَى », est rapporté de façon neutre (n° 758) ; les deux avis d'al-Furūq (66e différence) sont « لِلْقَاضِي وَالْغَزَالِيُّ » ; l'objection à al-Qāḍī est d'ar-Rahūnī ;
- 08 : l'avis contraire est de ʿAbd al-Wahhāb selon at-Tawḍīḥ et al-Bājī, avec la remarque d'al-Ḥaṭṭāb sur at-Talqīn et al-Maʿūna ; chez Ibn ʿArafa, la riwāya d'Ismāʿīl sur les khawārij suit la citation de ʿIyāḍ ;
- 09 : le renvoi à Ibn al-ʿArabī reste d'un rattachement incertain (n° 769) ;
- 11 : la préférence pour l'avis d'Ashhab et le milieu du temps est d'Ibn al-ʿArabī, cité par al-Ḥaṭṭāb ; al-Dasūqī et al-ʿAdawī l'attribuent à « ح » (n° 765). `tarjih_hattab` est donc vide.

**3. Statuts.**
- « mashhur » seulement en 08 (« وَهَذَا هُوَ الْمَشْهُورُ ») ;
- « rajih » en 11 (al-ʿAdawī d'après al-Dasūqī : « وَهَذَا هُوَ الرَّاجِحُ ») et en 11b (al-Dardīr : « ثُمَّ الرَّاجِحُ التَّقْدِيمُ مُطْلَقًا ») ;
- l'avis d'Ibn al-ʿArabī (« وَالْأَوَّلُ أَوْلَى ») reste en « non_precise » ;
- les avis contraires sont en « qawl ».

Tarjīḥ d'al-Ḥaṭṭāb :
- 07 : la résolution de ne pas prier est un péché (« فَإِنَّ الْعَزْمَ عَلَى الْمَعْصِيَةِ وَالتَّصْمِيمَ عَلَيْهَا مَعْصِيَةٌ ») ; l'avis de la majorité est fondé ;
- 08 : le rattachement d'al-Lakhmī est l'avis de l'école ; la surérogatoire d'abord pour le ẓuhr et le ʿaṣr.

**4. Croisement (al-Dardīr / al-Dasūqī).**
- **Muʿtamad confirmé** pour les six fiches. En 11b, l'avis de la Mudawwana est jugé faible (« ضَعِيفٌ »).
- **Divergence** — 07 : la force de l'opinion de mourir. Al-Ḥaṭṭāb exige une opinion dominante ; al-Dasūqī et ʿAj (via al-ʿAdawī) comptent même une opinion faible.
- **Points à comparer** :
  - 07 : les autres empêchements (règles, démence). Al-Dasūqī les assimile à la mort, d'après al-Bunānī ; al-Kharashī et al-ʿAdawī disent le contraire ;
  - 09 : la règle vaut-elle pour le ṣubḥ seul ? Objection d'Ibn Marzūq, réponse de Tt (d'après Ibn ʿArafa) ;
  - 10 : le ʿishāʾ en Ramaḍān (al-Dasūqī contre Ibn Farḥūn) ;
  - 11 : l'auteur de la préférence pour le milieu du temps ; l'avis d'Ibn ʿAbd al-Ḥakam, lu de trois façons (Ibn al-ʿArabī, al-Dardīr, at-Tawḍīḥ) ;
  - 11b : le groupe visé par la Mudawwana.
- **Concordances** :
  - 07 : la prière faite après que le temps est devenu étroit est un accomplissement ; la résolution de ne pas prier ;
  - 08 : priorité relative (« هَذَا التَّقْرِيرُ لح », contre ʿAj) ; le groupe qui n'attend personne ; le premier instant du temps ; les prières concernées ;
  - 09 : refaire la prière avec le groupe ;
  - 10 : la prière du vendredi ; le motif du retard ;
  - 11 : le milieu du temps ;
  - 11b : la faiblesse de l'avis de la Mudawwana.

Toutes les mentions de « ح » et de « خِلَافًا لِـ » des pages 21604/178–180 ont été relevées : « وَقَيَّدَهُ ح » (07), « هَذَا التَّقْرِيرُ لح » et « بَيْنَ ح وَعِجْ » (08), « خِلَافًا لِلْبِسَاطِيِّ » (09), « خِلَافًا لِمَا ذَكَرَهُ ابْنُ فَرْحُونٍ » (10), « وَأَفَادَ ح » et « وَكَلَامُ ح » (11).

**5. Langue.**
- Matn de 07 « بِلَا أَدَاءٍ », gardé (n° 757).
- Matn de 11b « نَدْبُ تَأْخِيرِ » d'après al-Dardīr et al-Kharashī (n° 767).
- Observation nouvelle, sans effet : Ibn Ghāzī (14605/51) porte « وتزَادُ لِشِدَّةِ الْحَرِّ » ; Mawāhib, le Mukhtaṣar seul et al-Dardīr portent « وَيُزَادُ ». Notée dans les alertes de 11, sans numéro d'anomalie (à numéroter lors de la fusion de `anomalies-textes-2.md`).
- Les 10 termes de l'unité sont repris tels quels de `glossaire-p3.js`. Les fiches citent aussi huit termes déjà définis : « ظَنّ », « أَدَاء », « قَضَاء » (07), « وَقْتُ الْفَضِيلَةِ », « وَقْتُ التَّوْسِعَةِ » (08), « قَامَة », « ظِلُّ الزَّوَالِ » (10) et « شَفَق » (11b). Aucun ajout au glossaire.

**6. Compréhension.** Les six règles pratiques se lisent seules. Celle de 11 donne l'avis jugé le plus fort ; celle de 11b dit que l'avis de la Mudawwana est faible.

**Résultat.** Les six fiches sont `verifie`. Alertes :
- précisés : n° 757, 760, 764, 765, 767, 768 ;
- corrigé : n° 762 ;
- limite du texte : n° 758, 766 ;
- non résolus, sans effet sur les règles et non cités : n° 759, 761, 763, 769.

## Quiz

24 questions, une mise en situation par fiche.

| Fiche | Positions |
|---|---|
| 07 | B-D-A-C |
| 08 | A-C-B-D |
| 09 | C-A-D-B |
| 10 | A-D-C-B |
| 11 | D-A-B-C |
| 11b | D-A-C-B |

- Unité : A 6 | B 6 | C 6 | D 6.
- La première réponse est B, après la dernière de 06b (A) ; la dernière est B, comme à l'origine.
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante, sur sal-01-p1 et -p2 ensemble (script `node -e`).
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/sal/sal-01-p2.js` : sans erreur.
- `verif.js` (trois glossaires, sal-01-p1.js et sal-01-p2.js) : 18 fiches, 0 erreur, 0 doublon, 1 288 termes.
- Plan : les six fiches sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 681 | B 681 | C 681 | D 681. Sur le cours complet : A 689 | B 689 | C 689 | D 689 une fois tous les fichiers présents (corrigé à l'unité 90 refaite : le total de 720 repris des rapports précédents était faux).
- `controle_site.py` sur une copie complète du site (paquet de l'unité 98, plus tah-01-p35 à -p37, sal-01-p1 et sal-01-p2 refaits) :
  - 669 fiches et 1 288 termes chargés ; 0 erreur du socle, 0 anomalie ;
  - rendu du faṣl sal-01-01 : 45 fiches affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- Plus aucun fichier de leçons ne manque. `sal-01-p2.js` attend l'unité 83 (v2.1r).

## Ligne de journal (à reporter dans `docs/changelog-2.md`)

2026-12-01 — Unité 82 refaite : sal-01-01-07, -08, -09, -10, -11, -11b (Mawāhib, t. 1, p. 401–405 ; al-Dardīr / al-Dasūqī, t. 1, p. 179–181), dans `data/lecons/sal/sal-01-p2.js` v2.0r (la v2.0 et la v2.1 sont perdues) ; résultats de l'audit de l'unité 83 intégrés (n° 758, 759, 761, 762, 763, 769) ; citations 176 sur 176 ; plan, glossaires et manifeste inchangés.

## État (fin de l'unité 82 refaite)

```
ÉTAT DU PROJET — 2026-12-01 (unité 82 refaite)
Site : B0–B8 ✓ (déploiement reporté) ; contrat v1.15
Cours : Module 0 ✓ | tah-01 achevé et vérifié | sal-01 : sal-01-01 et sal-01-02 rédigés jusqu'à l'unité 98
Reprise des unités perdues : 72 à 82 refaites ; reste 83 à 89
Données : plan.js v1.91 | sal-01-p1.js v1.1r (complet) | sal-01-p2.js v2.0r (unité 82 ; unité 83 à refaire)
          | glossaire-p2.js v1.84 | glossaire-p3.js v1.15 | manifeste.js v1.43
Quiz : fichiers présents A 681 | B 681 | C 681 | D 681 ; cours complet A 689 | B 689 | C 689 | D 689 (corrigé)
Prochaine unité : 83 refaite = sal-01-01-12, -13, -14a, -14b, -15, -15b (Mawāhib, t. 1, p. 405–409,
        Shamela 569/404–408 ; al-Dardīr / al-Dasūqī 21604/180–182), à la suite dans sal-01-p2.js (v2.1r),
        avec les témoins de l'unité 83 (Ibn ʿArafa 16968/133–138, Minaḥ 21614/172 et 176, at-Tawḍīḥ 14442/262–264)
Textes attendus : aucun (sources lues sur Shamela par Claude)
```
