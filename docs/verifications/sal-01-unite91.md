# Rapport de vérification — Ṣalāt, unité 91 : sal-01-02-01 à -08 (début du faṣl de l'adhān)

Date : 2026-11-29. Fichiers :
- `data/lecons/sal/sal-01-p5.js` v5.0 (nouvelle partie, ≈ 75 Ko, 8 fiches ; marque `/* FIN-UNITE-91 */`) ;
- `data/manifeste.js` v1.41 (ajout de sal-01-p5.js) ;
- `data/glossaire-p3.js` v1.8 (9 termes de plus, 82 en tout) ;
- `data/plan.js` v1.84 (titre_ar de 01 et 05 alignés sur les fiches).

## Unité

Commande déduite : « unité suivante » après l'unité 90. L'état annonçait la leçon sal-01-02 (faṣl de l'adhān, 38 masāʾil au squelette).

Le faṣl est long : l'unité est ramenée à **8 masāʾil** (§7), segments 01 à 08, Mawāhib t. 1, p. 421–426 (Shamela 569/420–425), ≈ 6 pages. Le segment 09 (« مَجْزُومٌ ») commence en 569/425 et reste pour l'unité 92.

Nouvelle partie : avec ces fiches, `sal-01-p4.js` (≈ 132 Ko) aurait dépassé 190 Ko. Le faṣl commence donc dans `sal-01-p5.js`.

Sources lues sur Shamela (navigateur intégré) :
- Mawāhib 569/420–425 ;
- al-Dardīr / al-Dasūqī 21604/190–192 (t. 1, p. 191–193) ;
- al-Kharashī et al-ʿAdawī 91/227–228 ;
- le Mukhtaṣar seul 11355/29.

Comparaison du « ص » avec le Mukhtaṣar seul, al-Kharashī et al-Dardīr : aucun passage du matn ne manque entre 01 et 08.

| Fiche | Contenu | Mawāhib (t. 1) | Shamela 569 | al-Dardīr (t. 1) | Shamela 21604 |
|---|---|---|---|---|---|
| 01 | définition ; sunna du groupe ; obligation collective dans la ville | 421–423 | 420–422 | 191–192 | 190–191 |
| 02 | pas d'adhān pour les sunna et surérogatoires | 423 | 422 | 191 | 190 |
| 03 | pas d'adhān pour la prière manquée, la prière funéraire, le temps de nécessité | 423–424 | 422–423 | 191–192 | 190–191 |
| 04 | l'adhān du vendredi, sunna | 424 | 423 | 192 | 191 |
| 05 | formules dites deux fois ; nullité, intention, oubli, inversion | 424–425 | 423–424 | 192–193 | 191–192 |
| 06 | « الصَّلَاةُ خَيْرٌ مِنْ النَّوْمِ » deux fois, même seul | 425 | 424 | 192–193 | 191–192 |
| 07 | le tarjīʿ | 425–426 | 424–425 | 193 | 192 |
| 08 | la voix du tarjīʿ | 426 | 425 | 193 | 192 |

## Vérification (étape 6)

1. **Traçabilité.**
   - 189 fragments arabes (`frags.py`, `fh.py`, au plus 24 mots) contrôlés par empreintes (`__fcheck`) sur 569/420–425, 21604/190–192, 91/227–228 et 11355/29.
   - **188 sur 189** ; le manquant est le titre du bāb dans l'en-tête (attendu).
   - Relecture contradictoire des affirmations françaises. Corrections :
     - 07 : `tarjih_hattab` vidé. Le « وَهُوَ ظَاهِرٌ » de la fin du tanbīh peut viser le dernier avis shāfiʿite et ne porte pas sur la règle. Une alerte le dit.
     - 03 : le troisième avis d'Ibn Nājī (« وَاخْتَارَ … ») est rapporté sans attribution : le sujet du verbe n'est pas nommé.
2. **Attributions.**
   - 01 : Ibn ʿArafa ; al-Ubbī ; al-Lakhmī ; riwāyas d'al-Ṭabarī et d'Ashhab ; ʿIyāḍ (al-Ikmāl) ; al-Aqfahsī et al-Shabībī (tanbīh).
   - 02 : Ibn Nājī, Ibn ʿAbd as-Salām, al-Lakhmī, Ziyād (nom non développé).
   - 03 : Ashhab, al-Abharī, Ibn ʿAbd as-Salām (par Ibn Nājī) ; at-Tawḍīḥ ; aṭ-Ṭirāz ; Ibn ʿArafa ; Ibrāhīm ibn Hilāl.
   - 04 : al-Lakhmī, Ibn ʿAbd as-Salām, Ibn ʿArafa (Ibn ʿAbd al-Ḥakam), al-Jazūlī, aṭ-Ṭirāz.
   - 05 : Ibn ʿArafa, al-Māzirī, Mālik et Aṣbagh, Ibn Yūnus, Ibn Nājī, aṭ-Ṭirāz, adh-Dhakhīra, al-Jawāhir, al-Fākihānī, Ashhab. « قَالَ الشَّارِحُ » reste « le commentateur ».
   - 06 : la Mudawwana, Ibn Wahb, Mālik (Mukhtaṣar d'Ibn Shaʿbān), al-Lakhmī, aṭ-Ṭirāz, at-Tawḍīḥ.
   - 07 : adh-Dhakhīra (Abū Ḥanīfa), al-Lakhmī, aṭ-Ṭirāz, Ibn ʿArafa, Ibn Rushd, ʿIyāḍ.
   - 08 : ʿIyāḍ, Ibn al-Ḥājib, al-Ubbī, Ibn Bashīr, at-Tawḍīḥ, aṭ-Ṭirāz, ash-Shāmil, al-Māzirī.
   - Sigles d'al-Dasūqī : « ح », « بن », « شَيْخُنَا » (al-ʿAdawī) développés ; « عج » cité comme sigle non défini.
3. **Statuts.**
   - « mashhur » seulement là où le texte emploie le mot :
     - 01 : al-Ubbī ;
     - 04 : al-Jazūlī ;
     - 05 : al-Māzirī sur la iqāma doublée ;
     - 06 : la Mudawwana ;
     - 08 : première lecture.
   - « shadh » en 03 (at-Tawḍīḥ : « إلَّا عَلَى قَوْلٍ شَاذٍّ »).
   - « الْمَعْرُوفُ » (07) est noté « non_precise », selon la convention de l'unité 24.
   - `tarjih_hattab` :
     - 01 : « وَهَذَا هُوَ الظَّاهِرُ » ;
     - 06 : « وَهُوَ ظَاهِرٌ », approbation d'aṭ-Ṭirāz ;
     - ailleurs : null.
4. **Croisement (al-Dardīr / al-Dasūqī).**
   - **Muʿtamad confirmé** pour les huit fiches ; aucune divergence de règle.
   - Concordances notables :
     - l'obligation collective dans la ville (01), avec un renvoi d'al-Dasūqī à « ح » ;
     - la première lecture de la voix (08) ;
     - celui qui fait l'adhān seul dit la formule du ṣubḥ (06).
   - Points à comparer :
     - 04 : le premier adhān du vendredi (al-Bunānī : seulement recommandé ; al-ʿAdawī : la sunna a une raison) ;
     - 05 : l'ordre inversé (al-Dasūqī : recommencer ; al-Māzirī : refaire la formule inversée) et l'intention (adh-Dhakhīra contre « عج » chez al-ʿAdawī).
   - Compléments :
     - 03 : la prière funéraire, les prières réunies, l'interdiction si l'on pense faire sortir le temps ;
     - 05 : la mesure des formules simples (al-Dardīr : la moitié aussi ; al-Dasūqī : la moindre partie ne nuit pas).
5. **Langue.**
   - Matn corrigé :
     - 01 : « سُنَّ الْأَذَانُ » (n° 834) ;
     - 05 : « مُثَنًّى » (n° 836).
   - Variantes gardées selon Mawāhib :
     - 01 : « طَلَبَتْ غَيْرَهَا » (n° 835) ;
     - 07 : « مُرَجَّعُ » (n° 837).
   - 9 termes nouveaux (`glossaire-p3.js` v1.8) : أَذَان، مِصْر، شِعَار، شَاذّ، مُثَنًّى، جُمْلَة، إِيتَار، تَرْجِيع، تَكْبِير.
   - Dix termes déjà définis restent dans les fiches seulement.
   - Transcriptions au barème.
6. **Compréhension.** Les huit règles pratiques se lisent seules. Celle de 08 décrit la voix pas à pas.

Les huit fiches sont marquées `verifie` : les alertes restantes ne touchent pas la règle.

## Quiz

32 questions, positions A 8 | B 8 | C 8 | D 8 ; une mise en situation par fiche.

| Fiche | Positions |
|---|---|
| 01 | C-A-D-B |
| 02 | D-B-C-A |
| 03 | B-D-A-C |
| 04 | A-C-B-D |
| 05 | C-A-D-B |
| 06 | D-B-C-A |
| 07 | B-D-A-C |
| 08 | A-C-D-B |

La première réponse est C, après la dernière du cours (B, sal-01-01-syn). Aucune position n'est répétée deux fois de suite, ni dans une fiche, ni d'une fiche à la suivante. Les 32 réponses désignées ont été relues une à une (sortie de type `quizdump.js`) : elles sont justes.

Total du cours : A 650 | B 650 | C 650 | D 650 (calculé : 642 + 8). Dernière réponse du cours : B (sal-01-02-08).

## Contrôles techniques

- `node --check` : sal-01-p5.js, glossaire-p3.js, manifeste.js et plan.js sans erreur.
- `verif.js` (glossaire-p3.js, sal-01-p5.js) : 8 fiches, 0 erreur ; 82 termes, 0 doublon. Doublons avec `glossaire.js` (v1.26) et `glossaire-p2.js` (v1.84) cherchés dans les fichiers du Projet : aucun.
- Plan : les 8 fiches y figurent, titres et titre_ar identiques.
- `controle_site.py` **non lancé** : le code du site (B0 à B8) n'est pas dans la copie de travail ; l'accès au dépôt a été refusé dans cette séance.

## Anomalies n° 834 à 840 (section à reporter dans `anomalies-textes-2.md`, avant « ## Bilan »)

### Ṣalāt, unité 91 — sal-01-02-01 à -08 (n° 834 à 840) (2026-11-29)

Début du faṣl de l'adhān. Témoins : le Mukhtaṣar seul (11355, p. 29) ; al-Kharashī et al-ʿAdawī (91, p. 227–228) ; al-Dardīr / al-Dasūqī (21604/190–192).

| N° | Fiche (p.) | Sujet | Lecture imprimée | Nature | Témoin | Résultat |
|---|---|---|---|---|---|---|
| 834 | sal-01-02-01 (569/420) | Matn | « فَصْلُ سُنَّ الْأَذَانِ » | Cas fautif (génitif) | 21604/190 « (سُنَّ الْأَذَانُ) » ; 91/227 ; 11355, p. 29 | **Corrigé** ; plan v1.84 |
| 835 | sal-01-02-01 | Matn | « طَلَبَتْ غَيْرَهَا » | Variante (voix) | 91/227 et 11355, p. 29 : « طُلِبَتْ غَيْرُهَا » ; 21604/190 comme Mawāhib | **Précisé** : même sens ; gardé |
| 836 | sal-01-02-05 (569/423) | Matn | « مُثَنَّى » | Tanwīn manquant | 21604/191 « (مُثَنًّى) » ; 91/228 « مُثَنًّى » | **Corrigé** ; plan v1.84 |
| 837 | sal-01-02-07 (569/424) | Matn | « مُرَجَّعُ » | Variante | 21604/192 « (مُرَجَّعٌ) بِفَتْحِ الْجِيمِ » ; 91/228 « مُرَجِّعُ » | **Précisé** : fatḥa gardée d'après al-Dardīr |
| 838 | sal-01-02-08 (569/425) | Lemme | « (بِأَرْفَعَ مِنْ صَوْتِهِ أَوَّلًا)ش » sans « ص » | Marque absente | 11355, p. 29 ; 21604/192 ; 91/228 | **Précisé** : segment du matn ; sans effet |
| 839 | sal-01-02-01 (569/420) | Citation d'Ibn ʿArafa | « طَرِيقًا لِلْبَغْدَادِيَّيْنِ وَالشَّيْخِ » | Duel attendu | Aucun témoin lu (Ibn ʿArafa non chargé) | **Non résolu** : non utilisé |
| 840 | sal-01-02-01 (569/420) | Citation d'al-Aqfahsī | « هَلْ الْأَذَانُ أَفْضَلُ أَمْ الْإِقَامَةُ » puis « أَنَّ الْإِمَامَةَ أَفْضَلُ » | Mot probablement altéré | Même page (al-Shabībī) ; 91/227 (al-ʿAdawī) : l'imamat | **Précisé** : lu « l'imamat » ; non cité |

Bilan après l'unité 91 : 840 anomalies ; prochain n° = 841. L'unité compte 7 alertes nouvelles, sous le seuil de 8. L'audit des n° 834 à 840 et des alertes de l'unité 92 se fera après l'unité 92, faṣl long (décision n° 6).

## Ligne de journal (à reporter dans `docs/changelog-2.md`)

2026-11-29 — Unité 91 : sal-01-02-01 à -08 (Mawāhib, t. 1, p. 421–426 ; al-Dardīr / al-Dasūqī, t. 1, p. 191–193), début du faṣl de l'adhān, dans une nouvelle partie `data/lecons/sal/sal-01-p5.js` v5.0 (manifeste v1.41) ; unité limitée à 8 masāʾil (faṣl de 38) ; matn corrigé (n° 834, 836), plan v1.84 ; glossaire-p3 v1.8 (9 termes) ; anomalies n° 834 à 840 ; citations 188 sur 189 (titre du bāb attendu).

## État (fin de l'unité 91)

```
ÉTAT DU PROJET — 2026-11-29 (fin de l'unité 91)
Site : B0–B8 ✓ (déploiement reporté) ; contrat v1.15
Cours : Module 0 ✓ | tah-01 achevé et vérifié | sal-01 : squelette partie 1 (sections 01–05) ;
        sal-01-01 achevé (51 fiches + synthèse) ; sal-01-02 (adhān, 38 masāʾil) : 8 fiches vérifiées (01 à 08)
Données : plan.js v1.84 | sal-01-p1.js v1.1 (hors dépôt) | sal-01-p2.js v2.1 | sal-01-p3.js v3.3
          | sal-01-p4.js v4.3 (≈ 132 Ko, figé) | sal-01-p5.js v5.0 (≈ 75 Ko) | glossaire-p2.js v1.84
          | glossaire-p3.js v1.8 | manifeste.js v1.41
Quiz : A 650 | B 650 | C 650 | D 650 (calculé) ; dernière réponse : B
Anomalies : 840 ; prochain n° = 841 (813, 829, 839 non résolus)
Prochaine unité : 92 = LEÇON sal-01-02-09 à -13 et suivants, 6 à 8 masāʾil (« مَجْزُومٌ », « بِلَا فَصْلٍ … »,
        « وَبَنَى إنْ لَمْ يُطِلْ », « غَيْرُ مُقَدَّمٍ عَلَى الْوَقْتِ », « إلَّا الصُّبْحَ فَبِسُدُسِ اللَّيْلِ » ;
        Mawāhib 569/425 et suiv. ; al-Dardīr / al-Dasūqī 21604/192 et suiv.), à la suite dans sal-01-p5.js ;
        puis audit des n° 834 et suivants ; première réponse de quiz ≠ B
        À voir : « لِكَسَلَامٍ » (11355, 91) contre « لِكَلَامٍ » (plan) au segment 10 ; « الْأَخِيرِ » après « سُدُسِ اللَّيْلِ »
        (11355) au segment 13
Textes attendus : aucun (sources lues sur Shamela par Claude) ; joindre unite91-fichiers.zip si le dépôt
        n'a toujours pas les correctifs 72 à 91
```

## Reste à faire

1. **Dépôt** : appliquer dans l'ordre les correctifs jusqu'à `unite90.patch`, puis `unite91.patch` (`git am`). `unite91.patch` est construit sur l'état de l'unité 90. Si un hunk refuse, prendre les fichiers dans `unite91-fichiers.zip`.
2. **Contrôle de rendu complet** (`controle_site.py`) sur le dépôt, y compris sal-01-p1 à -p5 et la synthèse sal-01-01-syn.
3. Les points restés ouverts dans les rapports 83 à 90 (reports dans sal-01-p1.js, synthèse Q1–Q4, fusion des documents).
