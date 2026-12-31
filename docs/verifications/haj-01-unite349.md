# Rapport de vérification — unité 349 (2026-12-31) : squelette du livre du pèlerinage, trois premières parties

**Unité :** ouverture du Kitāb al-Ḥajj (préfixe `haj`), bāb haj-01 : 81 segments, en trois parties. La suite du bāb, à partir de « وَرُكْنُهُمَا الْإِحْرَامُ », est à détailler. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 465 à t. 3, p. 7 (Shamela 569, pages 1015–1116).
**Croisement :** al-Sharḥ al-kabīr, t. 2, p. 2–21 (Shamela 21604, pages 552–571).
**Témoins :** al-Kharashī (91/634–653) ; al-Mawwāq (21611/1068–1122) ; ʿUlaysh (21614/708–815) ; Mukhtaṣar seul (11355/95–96).

**Fichiers :**
- `data/plan-p5.js` v1.0 (nouveau, ≈ 24 Ko) ;
- `data/manifeste.js` v1.112 (une ligne ajoutée, après `plan-p4.js`) ;
- inchangés : les fiches, le glossaire, le code ; plan-p4.js (v1.1) est figé.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite349\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
**Découpage :** par thème, comme pour zak-01-01 à -06 et saw-01 ; l'ordre du matn est gardé.

| Partie | Contenu | Shamela 569 | Lemmes du « ص » | De plus par partage | Sans « ص » | Segments |
|---|---|---|---|---|---|---|
| haj-01-01 | L'obligation, et le pèlerinage des enfants | 1015–1037 | 13 | 1 | 0 | 14 |
| haj-01-02 | Être capable de partir | 1041–1095 | 19 | 1 | 0 | 20 |
| haj-01-03 | Faire accomplir le pèlerinage par quelqu'un d'autre | 1096–1116 | 40 | 3 | 5 | 47 |
| **Total** | | | **72** | **5** | **5** | **81** |

Deux lemmes sont réunis dans un seul segment (03-22) : 72 + 5 + 5 − 1 = 81. Le compte de 72 lemmes vient d'une recherche automatique (73 avec le premier lemme de la partie suivante).

**Pourquoi pas tout le livre :** dans le Mukhtaṣar seul, il occupe environ douze pages, contre trois pour le bāb du jeûne. Il sera détaillé en plusieurs fois.

## Contrôle des titres arabes
Les 81 `titre_ar` ont été cherchés par outil dans six textes, sans voyelles ni espaces. **Chacun se trouve dans au moins deux textes.**

| Texte | Trouvés sur 81 |
|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 79 |
| ʿUlaysh (matn en tête de page) | 79 |
| Mukhtaṣar seul | 76 |
| al-Mawwāq (mots entre parenthèses) | 64 |
| « ص » de Mawāhib | 60 |
| al-Kharashī (entre « ص » et « ش ») | 57 |

**Voyelles :** comparées par outil dans les cinq textes vocalisés. 79 titres s'y retrouvent à l'identique dans au moins un texte ; les deux autres (02-17, 03-26) ont été relus à la main : 02-17 est vocalisé ainsi dans al-Mawwāq et dans le « ص » ; 03-26 suit les mots d'al-Dardīr, avec « فَيُجْزِيَهُ » au lieu de « فَيَجْزِيَهُ ».

**Titres français :** ils suivent le matn commenté d'al-Dardīr, lu en entier pour ces trois parties. Le commentaire d'al-Ḥaṭṭāb et la glose d'al-Dasūqī seront lus fiche par fiche.

## Anomalies n° 1962 à 1996

| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 1962 | 01-01 | « ص » : « بَابُ فَرْضِ الْحَجِّ وَسُنَّةِ الْعُمْرَةِ » ; ʿUlaysh : « فَرْضُ الْحَجِّ » | « فُرِضَ الْحَجُّ وَسُنَّتْ الْعُمْرَةُ » (al-Dardīr, al-Mawwāq) ; même sens |
| 1963 | 01-05 | « ص » : « وَمُطْبِقٌ » ; al-Mawwāq : « وَمُطْبِقٍ » | « وَمُطْبَقٍ » (al-Dardīr ; ʿUlaysh épelle le « fatḥa ») |
| 1964 | 01-09 | « ص » : « مَقْدُورُهُ », « قَبْلَهَا » (« avant elle ») | « مَقْدُورَهُ », « قَبِلَهَا », « l'acte accepte » |
| 1965 | 01-11 | « ص » : « ضَيَاعُهُ » ; al-Mawwāq : « ضَيْعَتُهُ » ; ʿUlaysh : « ضَيْعَةً » | « ضَيْعَةٌ » (al-Dardīr, al-Kharashī) ; même sens |
| 1966 | 01-12 | al-Dardīr : « كَجَزَاءٍ صَيْدٍ » ; al-Kharashī : « كَجَزَاءِ الصَّيْدِ » | « كَجَزَاءِ صَيْدٍ » |
| 1967 | 01-13b | « ص » : « وَقْتُ » | « وَقْتَ » |
| 1968 | 02-04 | « ص » : « الَّذِي لَهُ صَنْعَةٌ » ; al-Mawwāq : « كَذِي صَنْعَةٍ » | « لِذِي صَنْعَةٍ » (al-Dardīr, ʿUlaysh) |
| 1969 | 02-07 | al-Mawwāq : « تَرَكَ وَلَدَهُ » | « تَرْكِ وَلَدِهِ » |
| 1970 | 02-11 | « ص » : « لَكَمِيدٍ » ; al-Mawwāq : « صَلَاتِهِ لِكَمِيدِ » ; ʿUlaysh : « يُضَيِّعُ » | « يُضَيِّعَ رُكْنَ صَلَاةٍ لِكَمَيْدٍ » (al-Dardīr) : « à cause du mal de mer, par exemple » |
| 1971 | 02-12 | « ص », al-Kharashī, al-Mawwāq : « تُخَصَّ » | « تَخْتَصَّ » (al-Dardīr, ʿUlaysh) ; même sens |
| 1972 | 02-13 | « ص » : « وَزِيَادَةُ » ; « ص », al-Kharashī, al-Mawwāq : sans « لَهَا » ; al-Kharashī, ʿUlaysh : « أَمِنَتْ » | « وَزِيَادَةِ مَحْرَمٍ أَوْ زَوْجٍ لَهَا كَرُفْقَةٍ أُمِنَتْ » (al-Dardīr) |
| 1973 | 02-16 | al-Mawwāq : « وَإِلَّا لِخَوْفٍ » | « إلَّا لِخَوْفٍ » |
| 1974 | 03-02 | « ص » : « وَالْمَضْمُونَةُ » | « فَالْمَضْمُونَةُ » ; même sens |
| 1975 | 03-08 | al-Mawwāq : « اشْتِرَاطُ » | « اشْتِرَاطٌ » |
| 1976 | 03-09 | « ص » : « وَصَحَّتْ … وَيُعَيَّنُ » | « وَصَحَّ … وَتَعَيَّنَ » ; même sens |
| 1977 | 03-12 | « ص », al-Kharashī : « مَا فَهِمَ » (« ce qu'il a compris ») | « مَا فُهِمَ », « ce que l'on a compris » (al-Dardīr, al-Mawwāq, ʿUlaysh) |
| 1978 | 03-14 | al-Dardīr : « يَتَعَمَّدُ » ; ʿUlaysh : « مُوجِبُهُمَا » | « لَمْ يَتَعَمَّدْ مُوجِبَهُمَا » |
| 1979 | 03-18 | « ص » : « وَلَوْ قِسْمٌ » | « وَلَوْ قُسِمَ », « même déjà partagé » |
| 1980 | 03-19 | al-Mawwāq : « قُدِّمَ عَلَى عَامِ الشَّوْطِ » (« l'année du tour ») | « قَدَّمَ عَلَى عَامِ الشَّرْطِ », « l'année convenue ». **Le sens change** |
| 1981 | 03-20 | « ص » : « الزِّيَادَةَ » (« le supplément ») | « الزِّيَارَةَ », « la visite » (tous les autres). **Le sens change** |
| 1982 | 03-21 | al-Kharashī : « أَفْرَادَ الْغَيْرَةِ » | « إفْرَادًا لِغَيْرِهِ » |
| 1983 | 03-23 | « ص » : « أَوْ مِيقَاتُ شَرْطٍ » ; al-Kharashī : « شَرَطَ » | « أَوْ مِيقَاتًا شُرِطَ » |
| 1984 | 03-24, 03-25 | « ص », al-Mawwāq : « وَعُدِمَ كَغَيْرِهِ أَوْ قَرَنَ » | « أَوْ عُدِمَ كَغَيْرِهِ وَقَرَنَ » (al-Dardīr, qui signale la copie « وَعُدِمَ » ; ʿUlaysh ; Mukhtaṣar seul) |
| 1985 | 03-26 | « ص » : « يُفْسَخُ » ; al-Mawwāq : « يَنْفَسِخُ » ; « ص », al-Mawwāq, al-Kharashī : « لِنَفْسِهِ » | « تَنْفَسِخُ », « عَنْ نَفْسِهِ » (al-Dardīr, ʿUlaysh) ; même sens |
| 1986 | 03-27 | al-Mawwāq : « وَمَنْعُ اسْتِنَابَةِ » | « وَمُنِعَ اسْتِنَابَةُ » |
| 1987 | 03-28 | « ص » : « وَإِجَارَةٌ لِنَفْسِهِ » | « وَإِجَارَةِ نَفْسِهِ » |
| 1988 | 03-29 | al-Dardīr : « وَنُفِّذَتْ » | « وَنَفَذَتْ » (« ص » et les trois témoins) ; même sens |
| 1989 | 03-30 | « ص » : « حُجَجٌ » (« des arguments ») ; ʿUlaysh : « وَحَجَّ » ; al-Kharashī : « إنَّ وَسَّعَ » | « وَحُجَّ عَنْهُ حِجَجٌ إنْ وَسِعَ » (al-Dardīr) : « des pèlerinages ». **Le sens change** |
| 1990 | 03-32 | ʿUlaysh : « يَقُولَ وَيُحَجُّ » | « يَقُولَ يُحَجُّ » |
| 1991 | 03-32b | al-Kharashī : « لِمُعَيِّنٍ » | « لِمُعَيَّنٍ », « à une personne désignée » |
| 1992 | 03-33 | « ص », al-Mawwāq, ʿUlaysh : « ثُلُثَهَا » | « ثُلُثُهَا » (al-Dardīr, qui explique ce cas) ; même sens |
| 1993 | 03-34 | « ص », ʿUlaysh, Mukhtaṣar seul : « لِلضَّرُورَةِ » (« en cas de nécessité ») | « لِلصَّرُورَةِ », « pour celui qui n'a jamais fait le pèlerinage » (al-Dardīr, qui épelle la lettre ; al-Mawwāq, al-Kharashī). **Le sens change** |
| 1994 | 03-35 | al-Mawwāq ajoute « وَحَاجٌّ » | sans l'ajout |
| 1995 | 03-37 | « ص » : « لَا الْإِشْهَادِ » | « لَا الْإِشْهَادُ » |
| 1996 | 03-39 | « ص » et les trois témoins : « مَنْ حَجَّ عَنْهُ » | « مَنْ حُجَّ عَنْهُ » (al-Dardīr) |

Toutes sont résolues. Dernier n° 1996 (n° 1717 annulé), soit 1 995 anomalies ; prochain n° = 1997. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Citer chaque anomalie dans l'alerte de sa fiche.**
- **Khalīl n'est pas toujours l'avis retenu.** Al-Dardīr le tranche ou le corrige en : 01-02 (partir dès que l'on peut), 01-12, 02-09 (celui qui vit déjà d'aumônes), 02-14, 03-27c (interdit, selon l'avis le plus fort).
- **Droit ancien :** 01-08, 01-13 (en partie), 02-05, 02-16, 03-34 (en partie).
- **02-05 :** sujet dur (vente d'un enfant d'esclave) : dire seulement que la règle relève de l'esclavage, disparu ; aucun détail repris.
- **02-12 à 02-14 :** la femme qui voyage : question très actuelle ; s'en tenir aux textes, et dire ce qu'ils ne traitent pas (avion, règles d'entrée du pays).
- **02-19 :** offrir une prière ou une récitation à un défunt : avis partagés ; ne pas trancher.
- **Partie 03 :** très technique (contrats) ; exemples concrets et phrases courtes.

## Contrôles techniques
- `node --check` : plan-p5.js, manifeste.js : OK. 81 identifiants, tous distincts.
- Contrôle du site : 2 272 fiches chargées, erreurs 0, erreurs JS 0, aucune anomalie nouvelle ; le livre du pèlerinage apparaît dans le menu, après le jeûne, avec ses 81 titres ; menu regardé à l'écran. Les pages des fiches n'ont pas été rendues de nouveau.
- Quiz inchangés : A 2 328 | B 2 328 | C 2 327 | D 2 325.

## Verdict
Trois premières parties de haj-01 détaillées : 81 segments.

## Suite
Prochaine unité : 350 = fiches haj-01-01-01 à -07, dans un nouveau fichier `data/lecons/haj/haj-01-p1.js` (manifeste à compléter). Sources : Mawāhib t. 2, p. 465–482 (569/1015–1032) ; al-Dardīr / al-Dasūqī t. 2, p. 2–4 (21604/552–554) ; al-Kharashī à partir de 91/634 ; al-Mawwāq à partir de 21611/1068 ; ʿUlaysh à partir de 21614/708. Ouvrir `glossaire-p4.js` avant tout ajout important : glossaire-p3.js approche 200 Ko.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 349)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01 : plan des parties 01 à 03 ✓ (0 fiche sur 81), suite à détailler
Données : plan-p4.js v1.1 figé | plan-p5.js v1.0 | manifeste.js v1.112 | glossaire-p3.js v2.124 | saw-02-p2.js v1.3 figé
Quiz : A 2 328 | B 2 328 | C 2 327 | D 2 325 ; dernière réponse : D
Anomalies : dernier n° 1996 (n° 1717 annulé) ; prochain n° = 1997 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 350 = haj-01-01-01 à -07
Textes attendus : aucun (lecture sur Shamela)
```
