# Rapport de vérification — Ṭahāra, unité 78 refaite (tah-01-11-26 à -30, synthèse du faṣl)

Date : 2026-11-30. Fichier : `data/lecons/tah/tah-01-p37.js` v23.2r. Les fiches sont ajoutées à la suite de l'unité 77, marque `/* FIN-UNITE-78 */`. Le fichier compte 24 fiches, dont la synthèse (≈ 167 Ko). La partie est close : la suite du cours est déjà dans `data/lecons/sal/`.

La v23.2 (2026-11-28) est perdue. La partie a été réécrite à partir des sources relues sur Shamela, en suivant le rapport d'origine (`tah-01-unite78.md`). Les fiches et les positions de quiz sont les mêmes.

Aucun autre fichier ne change :
- `plan.js` v1.91 porte déjà 26 à 30, dont 28b et 28c, avec les mêmes titres et titre_ar (contrôlé) ;
- `glossaire-p2.js` v1.84 contient déjà les 3 termes de l'unité.

`tah-01-p37.js` est maintenant complet : avec `tah-01-p35.js` et `tah-01-p36.js`, les unités 72 à 78 perdues sont toutes refaites.

## Unité

Fin du faṣl tah-01-11 : le nifās. Elle va de « ص (وَالنِّفَاسُ دَمٌ خَرَجَ لِلْوِلَادَةِ) » (Shamela 569/374) jusqu'à « كَمُلَ كِتَابُ الطَّهَارَةِ » (569/376). Cela correspond à Mawāhib, t. 1, p. 375–377.

- Croisement : al-Dardīr / al-Dasūqī, t. 1, p. 174–175 (21604/173–174).
- Témoins : le Mukhtaṣar seul (11355, p. 26), Ibn Ghāzī (14605, p. 50), al-Kharashī et al-ʿAdawī (91, p. 208–209), at-Tawḍīḥ (14442, p. 251–253), Ibn ʿArafa (16968, p. 125–126), al-Bayān (21751, p. 137–138).

| Fiche | Contenu |
|---|---|
| 26 | définition du nifās ; sang avant la naissance |
| 27 | sang entre deux jumeaux ; reprise ou nouveau compte |
| 28 | soixante jours au plus, sans minimum |
| 28b | soixante jours entre les jumeaux : deux nifās (absent du « ص ») |
| 28c | sang du nifās qui s'interrompt (absent du « ص », d'après al-Dardīr) |
| 29 | mêmes interdits que les règles ; la lecture |
| 30 | al-hādī et les ablutions |
| syn | synthèse du faṣl (8 questions) |

## Vérification (étape 6)

**1. Traçabilité.** Le fichier contient 334 fragments arabes (`frags.py`, maxmots 18), dont 94 pour l'unité 78. Le contrôle par empreintes porte sur `569/368–376`, `21604/169–174`, `11355/26`, `14605/50`, `91/205–209`, `14442/248–253`, `16968/124–126`, `14594/73–74`, `21735/128–129`, `21735/484` et `21751/137–138` (pages jointes deux à deux). Les 94 fragments de l'unité 78 sont retrouvés ; sur le fichier entier, 333 sur 334, le manquant étant le titre du bāb dans l'en-tête (attendu).

Au premier passage, une citation d'at-Tawḍīḥ n'était pas retrouvée : Shamela insère un repère de folio (« [٤٠/ ب] ») au milieu de la phrase. La citation commence maintenant après ce repère.

**2. Attributions.** Relues dans 569/374–376 : adh-Dhakhīra, Kitāb al-ʿAyn, aṣ-Ṣiḥāḥ, ʿIyāḍ (at-Tanbīhāt), ʿAbd al-Wahhāb, at-Tawḍīḥ, Ibn ʿArafa, Abū l-Ḥasan, la Mudawwana (Ibn al-Qāsim), Abū Muḥammad, al-Barādhiʿī, Abū Isḥāq, Ibn al-Ḥājib, Ibn Nājī, al-Madkhal, Mālik, al-Burzulī, Ibn al-Mājishūn, Ibn Ḥārith, an-Nawādir, Ibn Ḥabīb, Ibn Rushd, Ibn Jamāʿa at-Tūnisī, Ibn Rāshid (al-Lubāb), aṭ-Ṭirāz, at-Talqīn, al-Qarāfī. Chez al-Dasūqī : al-Bunānī (« بْن »), al-Ḥaṭṭāb (« ح »), at-Tūnisī.

Contrôles ciblés :
- « وَاَلَّذِي فِي التَّنْبِيهَاتِ أَظْهَرُ » (27) est d'al-Ḥaṭṭāb ;
- « وَهُوَ خِلَافُ الْمَعْرُوفِ » (29) suit son « (قُلْتُ) » ;
- « وَلَا يُسْأَلُ نِسَاءُ الْوَقْتِ » (28) est d'Ibn al-Mājishūn, rapporté par Ibn Ḥārith ;
- le renvoi d'al-Dasūqī « نَقَلَهُ ح عِنْدَ الْكَلَامِ عَلَى الْهَادِي » (fiche 13) est vérifié : al-Ḥaṭṭāb cite bien at-Talqīn et al-Qarāfī sous le segment 30.

**3. Statuts.**
- Mashhūr : 26 (le caillot de sang chez Ibn ʿArafa), 27 (le sang entre les jumeaux, d'après al-Dasūqī), 28 (soixante jours, d'après al-Kharashī et at-Tawḍīḥ).
- Rājiḥ : 27 (nouveau compte, « الْأَظْهَرُ » de ʿIyāḍ) et 30 (« الْأَظْهَرُ » d'Ibn Rushd, confirmé dans al-Bayān, n° 743).
- Ailleurs : `qawl` ou `non_precise`.
- Muʿtamad : confirmé pour les sept fiches par al-Dardīr / al-Dasūqī, avec deux réserves :
  - en 27, le passage ne donne pas de muʿtamad net entre la reprise et le nouveau compte ;
  - en 30, le muʿtamad d'al-Dardīr est contraire à « الْأَظْهَرُ » du matn.
- Tarjīḥ d'al-Ḥaṭṭāb : 27 et 29.

**4. Croisement.**
- Concordances : 26 (al-Kharashī), 28 (soixante jours ; pas de minimum), 28b, 29 (la lecture), 30 (impureté).
- Points à comparer : 26 (sang vu avant la naissance : des règles « عَلَى الْأَرْجَحِ » chez al-Dardīr ; al-Bunānī lit chez al-Ḥaṭṭāb l'inverse) et 27 (reprise ou nouveau compte).
- **Divergence** : 30 (le muʿtamad d'al-Dardīr contre « الْأَظْهَرُ » de Khalīl).
- Compléments : 27 (trois avis d'al-Dasūqī ; arrêt de quinze jours), 28b (at-Tawḍīḥ), 28c (pas d'habitude : jusqu'au maximum), 29 (liste d'al-Dasūqī).

**5. Langue.**
- Matn vocalisé d'après le « ص », ramené aux témoins pour 28 (n° 735) ; 28b et 28c d'après les témoins.
- Les 3 termes de l'unité et les termes déjà au glossaire sont repris tels quels ; aucun ajout.

**6. Compréhension.** Chaque règle pratique se lit seule ; 27, 28b et 28c renvoient les uns aux autres ; 29 renvoie aux interdits des fiches 16b à 25.

**Résultat.** Les sept fiches sont `verifie`. Alertes :
- corrigés : n° 735, 739 ;
- précisés : n° 734, 736, 737, 741, 742 ;
- limites du texte : n° 738, 740 ;
- confirmé : n° 743.

Le contenu des anomalies n° 734 à 743 est celui du rapport d'origine (`tah-01-unite78.md`), relu sur les témoins ; aucun statut ne change. L'audit de fin de faṣl du rapport d'origine (n° 653 à 743) reste valable.

## Synthèse du faṣl

`tah-01-11-syn` (`type: "synthese"`) : 8 questions, sur le même modèle que `tah-01-10-syn`. Elles couvrent :
- la définition des règles (01) ;
- leur durée (05a) ;
- l'interruption (02b, 10) ;
- les signes de pureté (14, 14b) ;
- les interdits et la lecture (16b, 22, 24, 25) ;
- le rapport après l'arrêt du sang (18, 20a, 20b) ;
- le nifās (28, 28b) ;
- al-hādī (30).

Chaque réponse renvoie aux fiches qui la fondent ; aucune règle nouvelle. Le tableau récapitulatif est construit par B3 à partir des fiches du faṣl.

## Quiz

Il y a 36 questions. Les positions sont identiques au rapport d'origine :

| Fiche | Positions |
|---|---|
| 26 | B-D-A-C |
| 27 | D-A-C-B |
| 28 | C-B-D-A |
| 28b | B-C-A-D |
| 28c | A-D-B-C |
| 29 | D-B-C-A |
| 30 | B-A-D-C |
| synthèse | D-A-C-B-D-A-B-C |

- La première réponse est B, après la dernière de 25 (A).
- Aucune position n'est répétée dans une fiche ni d'une fiche à la suivante.
- Unité : A 9 | B 9 | C 9 | D 9.
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/tah/tah-01-p37.js` : sans erreur.
- `verif.js` (glossaires et `tah-01-p37.js`) : 24 fiches (dont la synthèse), 0 erreur, 0 doublon, 1 288 termes ; A 25 | B 25 | C 25 | D 25.
- Plan : les 7 fiches sont au plan, titres et titre_ar identiques.
- `quizstat.js` sur les fichiers présents : A 663 | B 663 | C 663 | D 663. Sur le cours complet, d'après les rapports : A 720 | B 720 | C 720 | D 720 (inchangé).
- `controle_site.py` sur le faṣl tah-01-11 : 39 fiches et la synthèse affichées, aucun terme coupé, aucun quiz en échec, aucune erreur JS.
- Site complet : 651 fiches chargées. Deux fichiers manquent encore : `sal-01-p1.js`, `sal-01-p2.js`.
