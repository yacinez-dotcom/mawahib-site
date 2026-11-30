# Rapport de vérification — Ṭahāra, unité 73 refaite (tah-01-10-06 à -10 et synthèse)

Date : 2026-11-30. Fichier : `data/lecons/tah/tah-01-p35.js` v21.1r (à la suite de l'unité 72, marque `/* FIN-UNITE-73 */` ; 14 fiches). La partie est désormais figée.

La v21.1 (2026-11-27) est perdue. La partie a été réécrite à partir des sources relues sur Shamela, en suivant le rapport d'origine (`tah-01-unite73.md`). On garde les mêmes fiches, les mêmes positions de quiz et les mêmes anomalies (n° 643 à 652).

Aucun autre fichier ne change. `plan.js` v1.91 porte déjà les titres de 06 à 10, qui sont identiques à ceux des fiches. `manifeste.js` v1.43 déclare déjà le fichier. `glossaire-p2.js` v1.84 contient déjà les 7 termes nouveaux de l'unité.

## Unité

C'est la fin du faṣl tah-01-10 (la jabīra). Elle va de « ص (وَإِنْ غَسَلَ أَجْزَأَهُ) » (Shamela 569/361) à la farʿ d'Ibn Bashīr qui précède le faṣl du ḥayḍ (569/363). Cela correspond à Mawāhib, t. 1, p. 362–364.
- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 164–167 (21604/163–166).
- Témoins : le Mukhtaṣar seul (11355, p. 24) et al-Bayān (21751, p. 144).

| Fiche | Contenu |
|---|---|
| 06 | s'il lave quand même, cela suffit (deux lectures) ; farʿ : laver le seul sain ne suffit pas |
| 07 | plaie qu'on ne peut toucher, sur un membre du tayammoum : on la laisse et on fait les ablutions |
| 08 | même plaie hors des membres du tayammoum : quatre avis, aucun désigné comme retenu |
| 09 | attelle retirée ou tombée, même en prière : on interrompt, on la remet, on l'essuie |
| 10 | guérison : on fait l'acte d'origine ; oubli, guérison pendant la prière |
| syn | synthèse du faṣl (8 questions) |

## Vérification (étape 6)

**1. Traçabilité.** La partie de l'unité contient 71 fragments arabes (`frags.py`, au plus 17 mots).
- Contrôle par empreintes sur `569/360–363`, `21604/163–166` (pages jointes deux à deux), `21751/144` et `11355/24`.
- Résultat : **71 sur 71**.
- Au premier passage, un fragment était introuvable : « نُقِلَ ح عَنْ ابْنِ نَاجِيٍّ ». Il est en 21604/163, que le premier contrôle ne couvrait pas. La page a été ajoutée et la référence précisée dans l'alerte de 06.

**2. Attributions.** Les noms ont été vérifiés dans 569/361–363 :
- le commentateur (petit et grand commentaires, non nommé) ;
- Ibn al-Ḥājib, Ibn Nājī, Abū Bakr ibn ʿAbd ar-Raḥmān, Ibn Muḥriz, al-Māzirī, adh-Dhakhīra, al-Lakhmī ;
- Ibn ʿArafa, Ibn Shās, Ibn Farḥūn, Ibn Rāshid, at-Tawḍīḥ, Ibn ʿAbd as-Salām, ash-Shāmil ;
- les quatre avis de 08, d'après Ibn ʿArafa : ʿAbd al-Ḥaqq, « غَيْرُهُ », Ibn Bashīr, des maîtres de ʿAbd al-Ḥaqq ;
- al-ʿUtbiyya (audition de Saḥnūn) et Ibn Rushd, confronté à al-Bayān ;
- al-Burzulī, at-Tilimsānī d'après al-Bājī ;
- an-Nawādir (Ibn Ḥabīb, d'après Ibn al-Mājishūn, Ibn ʿAbd al-Ḥakam et Aṣbagh) et Ibn Bashīr.

La fā'ida sur le turban tombé n'a pas de nom d'auteur ; c'est signalé.

**3. Statuts.**
- Aucun « mashhūr » ni « rājiḥ » dans le passage. Les statuts sont `non_precise`, sauf les quatre avis de 08 et l'avis des poignets en 07, qui sont `qawl`.
- Muʿtamad confirmé par al-Dardīr pour 06, 07, 09 et 10. Il n'est **pas désigné** pour 08.
- Tarjīḥ d'al-Ḥaṭṭāb :
  - 06 : « وَيُحْتَمَلُ أَنْ يُرِيدَ ذَلِكَ جَمِيعًا » ;
  - 07 : jusqu'aux coudes ;
  - 08 : « وَالْقَوْلُ الرَّابِعُ أَحْوَطُ ».

**4. Croisement.**
- Divergence en 07, sur l'étendue des membres du tayammoum : al-Ḥaṭṭāb dit jusqu'aux coudes ; « عج » et ʿAbd al-Bāqī disent jusqu'aux poignets. Al-ʿAdawī suit al-Ḥaṭṭāb.
- Points à comparer :
  - 06 : la lecture d'al-Dasūqī de la phrase d'Ibn Nājī ;
  - 08 : l'auteur du deuxième avis ;
  - 09 : le délai, selon l'oubli ou la volonté.
- Compléments :
  - 07 : les deux conditions d'al-Dasūqī ;
  - 08 : refaire les deux à chaque prière (ʿAj contre al-Bunānī) ;
  - 09 : l'imam, la jumuʿa, la bande qui glisse ;
  - 10 : celui qui n'est plus en état de pureté, le ṣimākh.

**5. Langue.** Le matn est vocalisé d'après le « ص ». La variante « أَجْزَأَهُ » / « أَجْزَأَ » est le n° 643. Les termes sont repris tels quels de `glossaire-p2.js` ; il n'y a aucun ajout.

**6. Compréhension.** Chaque règle pratique se lit seule. La fiche 08 dit clairement qu'aucun des quatre avis n'est désigné comme retenu.

**Relecture contradictoire.** Corrections faites avant livraison :
- 06 : la remarque sur le lavage du seul sain était trop absolue. Elle est remplacée par les deux cas du farʿ d'al-Ḥaṭṭāb (Ibn al-Ḥājib : ne suffit pas ; l'autre cas : « فَالظَّاهِرُ … لَا يُجْزِئُهُ »), avec Abū Bakr ibn ʿAbd ar-Raḥmān et Ibn Muḥriz. Le report d'al-Dasūqī passe en `divergences`. L'explication de la question 3 cite maintenant Ibn al-Ḥājib.
- 07 : la phrase elliptique d'Ibn ʿArafa était paraphrasée en remarque. Elle passe en alerte de lecture.
- 10 : le ṣimākh était attribué à al-Dasūqī, alors qu'il est dans le texte d'al-Dardīr ; c'est corrigé.

**Résultat.** Les cinq fiches sont `verifie`. Alertes :
- n° 643 (précisé) ;
- n° 650 (corrigé, d'après al-Bayān) ;
- lectures non expliquées (Ibn ʿAbd as-Salām en 08, Ibn ʿArafa en 07), sans effet sur les règles.

## Quiz

Il y a 28 questions : 20 dans les fiches, 8 dans la synthèse. Les positions sont identiques au rapport d'origine :

| Fiche | Positions |
|---|---|
| 06 | D-A-C-B |
| 07 | D-B-A-C |
| 08 | A-C-B-D |
| 09 | B-D-C-A |
| 10 | C-A-B-D |
| synthèse | A-C-B-D-C-A-D-B |

- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante (la dernière de 05b est B).
- Chaque fiche a une mise en situation.
- Les 28 réponses désignées ont été relues avec `quizdump.js`. Les réponses de la synthèse ont été confrontées aux règles pratiques des fiches 01 à 10.

## Contrôles techniques

- `node --check data/lecons/tah/tah-01-p35.js` : sans erreur.
- `verif.js` (glossaires et `tah-01-p35.js`) : 14 fiches, 0 erreur, 0 doublon, 1 288 termes ; A 15 | B 15 | C 15 | D 15.
- `quizstat.js` sur les fichiers présents : A 622 | B 622 | C 622 | D 622. Sur le cours complet, d'après les rapports : A 704 | B 704 | C 704 | D 704.
- `controle_site.py` sur les fiches tah-01-10 : 14 fiches affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- `controle_site.py` sur le site complet : 612 fiches. Quatre fichiers manquent encore : `tah-01-p36.js`, `tah-01-p37.js`, `sal-01-p1.js`, `sal-01-p2.js`.

**Faṣl tah-01-10 terminé.** L'audit de fin de faṣl d'origine (n° 631 à 652) reste valable ; aucun statut ne change.
