# Rapport de vérification — Ṭahāra, unité 76 refaite (tah-01-11-13 à -18)

Date : 2026-11-30. Fichier : `data/lecons/tah/tah-01-p37.js` v23.0r (nouvelle partie, marque `/* FIN-UNITE-76 */`). Le fichier compte 8 fiches (≈ 66 Ko).

La v23.0 (2026-11-28) est perdue. La partie a été réécrite à partir des sources relues sur Shamela, en suivant le rapport d'origine (`tah-01-unite76.md`). Les fiches et les positions de quiz sont les mêmes.

Aucun autre fichier ne change :
- `plan.js` v1.91 porte déjà 13 à 18, dont 14b et 16b, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p2.js` v1.84 contient déjà les 17 termes de l'unité ;
- `manifeste.js` v1.43 déclare déjà `tah-01-p37.js`.

Séance faite sans le dossier du PC (accès refusé) : fichiers de départ pris dans le dépôt GitHub (`main`, avec les unités 72 à 75 refaites).

## Unité

Suite du faṣl tah-01-11 (le ḥayḍ). Elle va de « ص (وَالطُّهْرُ بِجُفُوفٍ، أَوْ قَصَّةٍ) » (Shamela 569/369) jusqu'avant « ص (أَوْ تَحْتَ إزَارٍ) » (569/372). Cela correspond à Mawāhib, t. 1, p. 370–373.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 171–173 (21604/170–172).
- Témoins : le Mukhtaṣar seul (11355, p. 26), Ibn Ghāzī (14605, p. 50), al-Kharashī et al-ʿAdawī (91, p. 205–207), at-Tawḍīḥ (14442, p. 248–251), Ibn ʿArafa (16968, p. 124), Ibn Shās (14594, p. 73–74), al-Muqaddimāt (21735, p. 484).

| Fiche | Contenu |
|---|---|
| 13 | sécheresse ou qassa |
| 14 | la qassa, plus probante (même pour l'habituée à la sécheresse, contre la lettre du matn) |
| 14b | attendre la qassa jusqu'à la fin du temps choisi (absent du « ص », d'après al-Dardīr) |
| 15 | la débutante : taraddoud ; pure par le premier signe vu |
| 16 | vérifier sa pureté au coucher et aux heures de prière, non avant l'aube |
| 16b | prière, jeûne, divorce (absent du « ص », d'après al-Dardīr) |
| 17 | début de la ʿidda |
| 18 | rapport dans le sexe ; ghousl imposé à l'épouse kitābiyya |

## Vérification (étape 6)

**1. Traçabilité.** Le fichier contient 142 fragments arabes (`frags.py`, maxmots 18). Le contrôle par empreintes porte sur `569/368–373`, `21604/169–172`, `11355/26`, `14605/50`, `91/205–207`, `14442/248–251`, `16968/124`, `14594/73–74` et `21735/484` (pages jointes deux à deux). Il en retrouve **141 sur 142** ; le manquant est le titre du bāb dans l'en-tête (attendu, comme à l'origine).

Au premier passage, une lecture conjecturée était entre guillemets (alerte n° 710). Elle est reformulée en français.

**2. Attributions.** Les noms ont été vérifiés dans 569/369–372 :
- la Mudawwana, at-Tawḍīḥ, Ibn al-Qāsim, ʿAlī (n° 703), Ibn Nājī, Ibn Hārūn, aṭ-Ṭirāz ;
- Ibn ʿAbd al-Ḥakam, al-Lakhmī (at-Tabṣira), al-Māzirī, al-Jawāhir, Ibn Farḥūn, al-Madkhal ;
- al-Bājī, Ibn Shās, al-Muntaqā, an-Nukat, al-Ubbī, an-Nawādir, Ibn Yūnus, al-Muqaddimāt (Ibn Rushd), Ibn Ḥabīb, Muṭarrif, ʿAbd al-Wahhāb (Sharḥ ar-Risāla), Ibn ʿArafa ;
- al-Mawwāq, Mālik, al-Dāwūdī, « الشَّيْخُ » d'après Ibn Ḥabīb (n° 709) ;
- Zarrūq (Sharḥ al-Irshād), al-Qarāfī, al-Bayān.

Chez al-Dasūqī : ʿIyāḍ, Ibn Ḥabīb, « بْن » (al-Bunānī), Abū ʿAlī al-Misnāwī, « عبق », « خش », « عج », Ibn Yūnus, Abū Bakr b. ʿAbd ar-Raḥmān.

**3. Statuts.**
- Rājiḥ : le rapport de ʿAbd al-Wahhāb (15), d'après Ibn Rushd (« وَنَقْلُهُ أَصَحُّ فِي الْمَعْنَى »).
- Mashhūr : l'obligation du jeûne empêchée (16b), d'après al-Kharashī (« عَلَى الْمَشْهُورِ ») et at-Tawḍīḥ.
- Ailleurs : `non_precise` ou `qawl`.
- Muʿtamad : confirmé pour les huit fiches par al-Dardīr / al-Dasūqī (15 : « وَهَذَا هُوَ الْمُعْتَمَدُ »).

**4. Croisement.**
- Concordances : 13 (définition de la sécheresse), 14 (force de la qassa même pour l'habituée à la sécheresse, contre la lettre du matn), 15 (rapport de ʿAbd al-Wahhāb / « بِأَيِّهِمَا سَبَقَ »), 16b (rattrapage du seul jeûne), 17, 18.
- Points à comparer : 14 (réponse d'al-Misnāwī), 15 (« لَا يَخْلُو عَنْ إشْكَالٍ »), 16 (réprobation de la vérification avant l'aube ; prière qui tombe en cas de doute : les deux du soir chez al-Dardīr, le ṣubḥ chez al-Kharashī), 17 (utilité du segment).
- Compléments : 13 (impureté de la qassa), 14b (temps choisi ou temps de nécessité), 16b (divorce le jour de pureté d'une femme au sang intermittent ; non-consommée, enceinte), 17 (la veuve), 18 (repentir ; contrainte au ghousl de la démente).
- Mentions de « ح » dans 21604/170–172 : « نَقَلَهُ ح عِنْدَ الْكَلَامِ عَلَى الْهَادِي » (fiche 13, à vérifier au segment 30) ; « ح ذَكَرَ فِي شَرْحِ الْوَرَقَاتِ » (segment 19, unité 77).

**5. Langue.**
- Matn vocalisé d'après le « ص » ; 14b et 16b d'après Ibn Ghāzī et al-Kharashī ; 17 et 18 lus à l'accusatif (n° 714, 717).
- Les 17 termes sont repris tels quels du glossaire ; aucun ajout.

**6. Compréhension.** Chaque règle pratique se lit seule ; 14 renvoie à 14b pour la durée de l'attente.

**Résultat.** Les huit fiches sont `verifie`. Alertes :
- corrigés : n° 703, 704, 709, 714, 715, 717, 719 ;
- précisés : n° 707, 708, 710, 711, 712, 716, 718, 720 ;
- limites du texte : n° 705, 713 ;
- non résolu, sans effet : n° 706.

Le contenu des anomalies n° 703 à 720 est celui du rapport d'origine (`tah-01-unite76.md`), relu sur les témoins ; aucun statut ne change.

## Quiz

Il y a 32 questions. Les positions sont identiques au rapport d'origine :

| Fiche | Positions |
|---|---|
| 13 | B-A-D-C |
| 14 | A-C-B-D |
| 14b | B-D-A-C |
| 15 | D-B-C-A |
| 16 | C-A-D-B |
| 16b | A-D-B-C |
| 17 | D-C-A-B |
| 18 | D-C-A-B |

- La première réponse est B, après la dernière de 12 (C).
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante.
- Chaque fiche a une mise en situation.
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/tah/tah-01-p37.js` : sans erreur.
- `verif.js` (glossaires et `tah-01-p37.js`) : 8 fiches, 0 erreur, 0 doublon, 1 288 termes ; A 8 | B 8 | C 8 | D 8.
- Plan : les 8 fiches sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 646 | B 646 | C 646 | D 646. Sur le cours complet, d'après les rapports : A 720 | B 720 | C 720 | D 720 (inchangé : l'unité 76 y était déjà comptée).
- `controle_site.py` sur les fiches tah-01-11 : 24 fiches affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- Site complet : 636 fiches chargées. Deux fichiers manquent encore : `sal-01-p1.js`, `sal-01-p2.js`.

`tah-01-p37.js` n'est pas plein. Le faṣl continue à la suite (unités 77 et 78 : tah-01-11-19 et suivants, puis la synthèse).
