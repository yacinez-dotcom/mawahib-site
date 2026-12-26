# Rapport de vérification — unité 314 (2026-12-26) : squelette du livre du jeûne, bāb saw-01

**Unité :** squelette du bāb saw-01 (le jeûne) : 159 segments, en sept parties. Bāb saw-02 (la retraite à la mosquée) annoncé, à détailler. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 379–453 (Shamela 569, pages 929–1003). Les pages 377–378 (569/927–928) ouvrent le livre, sans matn commenté.
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 509–541 (Shamela 21604, pages 508–540).
**Témoins :** al-Kharashī (91/588–619) ; al-Mawwāq (21611/973–1050) ; ʿUlaysh (21614/630–684) ; Mukhtaṣar seul (11355/90–92).

**Fichiers :**
- `data/plan-p4.js` v1.0 (nouveau, ≈ 43 Ko) ;
- `data/manifeste.js` v1.102 (une ligne ajoutée, après `plan-p3.js`) ;
- inchangés : les fiches, le glossaire, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite314\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
**Découpage :** Khalīl ne coupe pas ce bāb en fuṣūl. Les sept parties sont un découpage par thème, comme pour zak-01-01 à -06 ; l'ordre du matn est gardé.

| Partie | Contenu | Pages (t. 2) | Lemmes du « ص » | De plus par partage | Sans « ص » | Segments |
|---|---|---|---|---|---|---|
| saw-01-01 | Comment on sait que le ramadan commence | 379–396 | 27 | 1 | 0 | 28 |
| saw-01-02 | Ce qui est recommandé, ce qui est déconseillé | 396–417 | 18 | 2 | 2 | 22 |
| saw-01-03 | Ce qui rend le jeûne valable | 417–426 | 19 | 2 | 5 | 26 |
| saw-01-04 | Rattraper et expier | 427–437 | 18 | 1 | 8 | 27 |
| saw-01-05 | Ceux qui se sont crus autorisés à rompre | 437–441 | 15 | 0 | 4 | 19 |
| saw-01-06 | Ce qui est permis ; le rattrapage | 442–450 | 12 | 0 | 11 | 23 |
| saw-01-07 | Le jeûne promis par vœu | 451–453 | 9 | 0 | 5 | 14 |
| **Total** | | | **118** | **6** | **35** | **159** |

Le compte de 118 lemmes a été refait par recherche automatique dans les pages 929 à 1003 : 118.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans six textes. Chacun se trouve tel quel dans au moins l'un d'eux.

| Texte | Trouvés sur 159 |
|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 153 |
| Mukhtaṣar seul | 152 |
| ʿUlaysh (mots entre parenthèses) | 137 |
| al-Mawwāq (mots entre parenthèses) | 125 |
| al-Kharashī (entre « ص » et « ش ») | 106 |
| « ص » de Mawāhib | 102 |

Les écarts viennent de mots coupés par le commentaire, de citations partielles, ou des anomalies ci-dessous. Les 35 segments « sans ص » manquent bien tous dans Mawāhib.

**Voyelles :** 111 titres, les plus longs, ont été comparés mot à mot, par outil, aux textes vocalisés. Cinq n'ont pas pu l'être ainsi (03-15, 03-19b, 04-16c, 06-08, 07-08 : aucune suite de mots identique) ; 06-10 de même. Ces six titres et les 48 titres courts ont été comparés à la lecture. Chaque différence a été examinée : ce sont des terminaisons qui changent avec la phrase, ou les anomalies ci-dessous.

**Titres français :** ils suivent le commentaire d'al-Dardīr, lu en entier pour ce bāb. Le commentaire d'al-Ḥaṭṭāb n'a été lu qu'aux endroits utiles ; il sera lu en entier fiche par fiche.

## Anomalies n° 1819 à 1850

| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 1819 | 01-04, 01-06 | « ص » : « لَمْ يَرَ … كَذِبَا », « نَقَلَ » | « لَمْ يُرَ … كُذِّبَا », « نُقِلَ » (al-Mawwāq, ʿUlaysh) |
| 1820 | 01-05 | « ص » : « مُسْتَفِيضَةٌ » ; al-Dardīr, al-Mawwāq : « مُسْتَفِيضَةً » | « مُسْتَفِيضَةٍ » (ʿUlaysh), après « بِرُؤْيَةِ » |
| 1821 | 01-10 | « ص » : « وَغَيْرُهُمَا » ; al-Dardīr : « وَغَيْرِهَا » | « وَغَيْرِهِمَا » (al-Kharashī, al-Mawwāq, ʿUlaysh) |
| 1822 | 01-14 | al-Dardīr : « وَلِآخَرَ » | « لِآخَرَ » (« ص » et les trois témoins) |
| 1823 | 01-16 | « ص » : « كَفَرَ » (« a renié ») ; al-Dardīr : « كُفِّرَ » | « كَفَّرَ », « expie » (les trois témoins). **Le sens change** |
| 1824 | 01-17 | « ص » : « فَصَبِيحَةُ يَوْمِ الشَّكِّ » | « فَصَبِيحَتُهُ يَوْمُ الشَّكِّ » (al-Dardīr et les témoins) |
| 1825 | 01-21 | « ص » : « وَلِنُذُرٍ » | « وَلِنَذْرٍ » |
| 1826 | 01-25 | « ص » : « مُبِيحٍ لَهُ الْفِطْرَ » | « مُبَاحٍ لَهُ الْفِطْرُ » (al-Dardīr, al-Mawwāq, ʿUlaysh) ; même sens |
| 1827 | 02-05 à 02-08 | « وَعَشْرُ », « وَعَاشُورَاءُ » (« ص ») ou « وَعَشْرِ », « وَعَاشُورَاءَ » (témoins) ; « ص » : « وَرَجَبُ » | nominatif du « ص », « وَرَجَبٌ » ; même sens |
| 1828 | 02-11 | « ص » : « بِكصُومِ » | « بِكَصَوْمِ » |
| 1829 | 02-13b | « ص » : « وَكَرِهَ كَوْنَهَا » (« il a déconseillé ») | « وَكُرِهَ كَوْنُهَا » (al-Dardīr et les témoins) |
| 1830 | 02-15 | al-Dardīr : « حُفَرٍ » ; al-Mawwāq, ʿUlaysh : « حَفْرٍ » | « حَفَرٍ » (« ص ») : al-Dardīr admet lui-même « حَفَرٍ » et « حَفْرٍ » |
| 1831 | 02-15b | al-Dardīr : « نَذْرَ » | « نَذْرُ » (les témoins) |
| 1832 | 03-07 | « ص » : « مَسْرُودَ وَيَوْمٌ مُعِيَّنٌ، وَرُويْتُ » | « مَسْرُودٍ وَيَوْمٍ مُعَيَّنٍ وَرُوِيَتْ » |
| 1833 | 03-08 | « ص » : « بِمَرَضٍ » | « بِكَمَرَضٍ » : « comme une maladie » (tous les autres) |
| 1834 | 03-15 | « ص » : « لِمَعِدَتِهِ » | « لِمَعِدَةٍ » ; même sens |
| 1835 | 03-20 | « ص » : « وَغَالِبٍ » | « أَوْ غَالِبٍ » ; même sens |
| 1836 | 04-06 | « ص », al-Mawwāq : « بِطَلَاقٍ بَتَّ » ; al-Kharashī, ʿUlaysh : « بِطَلَاقٍ بَتٍّ » | « بِطَلَاقِ بَتٍّ » (al-Dardīr) ; même sens |
| 1837 | 04-11 | « ص » : « رَفْعُ » | « رَفْعَ » |
| 1838 | 04-14 | « ص » : « لِكُلِّ مُدٍّ » | « لِكُلٍّ مُدٌّ » : « à chacun, une mesure » |
| 1839 | 05-08 | « ص », al-Dardīr : « بِخِلَافٍ » | « بِخِلَافِ » (les trois témoins) |
| 1840 | 05-09 | « ص » : « يُقْبِلْ » ; les autres : « كِرَاءٍ » (« location ») | « كَرَاءٍ وَلَمْ يُقْبَلْ » : « comme celui qui a vu, et que l'on n'a pas cru » |
| 1841 | 05-14 | « ص » : « وَذُبَابٍ، وَغُبَارِ » | « أَوْ … أَوْ » (al-Dardīr) ; même sens |
| 1842 | 05-15 | « ص » : « فِي إحْلِيلٍ » | « مِنْ إحْلِيلٍ » ; même sens |
| 1843 | 06-08 | « ص », al-Mawwāq : « أَوْ بِمَرَضٍ » | « وَبِمَرَضٍ » (al-Dardīr, al-Kharashī, ʿUlaysh) |
| 1844 | 06-08d | al-Kharashī : « أَوْ مَالُهَا » | « أَوْ مَالِهَا » |
| 1845 | 06-10 | « ص », al-Kharashī, al-Mawwāq : « وَتَمَامُهُ » | « وَإِتْمَامُهُ » (al-Dardīr, ʿUlaysh) ; même sens |
| 1846 | 07-03 | « ص » : « وَابْتَدَأَ سَنَةً » | « وَابْتِدَاءُ سَنَةٍ » |
| 1847 | 07-05 | al-Dardīr : « يَلْزَمُهُ » | « يَلْزَمُ » ; même sens |
| 1848 | 07-06 | al-Dardīr et les témoins : « لَيْلَةً غَيْرَ عِيدٍ » | « لَيْلَةَ غَيْرِ عِيدٍ » (« ص ») ; même sens |
| 1849 | 07-08 | « ص » : « لِنَاذِرٍ » ; al-Dardīr : « سَابِقِيهِ » | « لِنَاذِرِهِ », « سَابِقَيْهِ » |
| 1850 | 07-09 | al-Dardīr : « لِمَرْأَةٍ », « تَطَوَّعَ » | « لِامْرَأَةٍ », « تَطَوُّعٌ » (« ص ») |

Toutes sont résolues. Dernier n° 1850 (n° 1717 annulé), soit 1 849 anomalies ; prochain n° = 1851. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Citer chaque anomalie dans l'alerte de sa fiche.**
- **Khalīl n'est pas toujours l'avis retenu.** Al-Dardīr le corrige ou nuance en : 01-08, 01-10, 01-11, 01-14, 01-14b, 03-07, 03-19b (le crachat), 04-04 (l'oubli), 04-12c, 04-18, 05-03, 05-11, 05-13, 06-02b, 06-03, 06-04 (« permis » au sens de déconseillé), 07-08c.
- **02-13b, 02-13c :** les « jours blancs » et les six jours de chawwâl : déconseillés sous conditions seulement ; bien exposer les conditions.
- **01-12, 01-06 :** le calcul des astres et la nouvelle venue d'un autre pays : questions très actuelles ; s'en tenir aux textes.
- **Santé (02-12, 02-15, 02-17, 03-16 à 03-19, 05-15, 06-08 à 06-08c) :** exposer la règle ; rappeler que l'avis d'un médecin compte (al-Dardīr cite « un médecin qui s'y connaît »).
- **Sujets intimes (01-27, 02-16, 03-14, 03-14b, 04-10, 04-12c, 04-12d, 04-16 à 04-18) :** mots simples et pudiques.
- **04-16 à 04-17 :** l'épouse forcée : exposer la règle sans banaliser la contrainte.
- **Droit ancien :** 04-15b et 04-16 (en partie), 04-16b, 06-11b.

## Contrôles techniques
- `node --check` : plan-p4.js, manifeste.js : OK. 159 identifiants, tous distincts (contrôle du socle).
- Contrôle du site : 2 051 fiches chargées, erreurs 0, anomalies 0, erreurs JS 0 ; le livre du jeûne apparaît dans le menu, après la zakât ; les 159 titres y sont. Les pages des fiches n'ont pas été rendues de nouveau.
- Quiz inchangés : A 2 123 | B 2 123 | C 2 123 | D 2 123.

## Verdict
Bāb saw-01 détaillé : 159 segments.

## Suite
Prochaine unité : 315 = fiches saw-01-01-01 à -08 (8 fiches), dans une nouvelle partie, `data/lecons/saw/saw-01-p1.js` (manifeste à compléter). Sources : Mawāhib t. 2, p. 377–386 (569/927–936) ; al-Dardīr / al-Dasūqī t. 1, p. 509–511 (21604/508–510) ; al-Kharashī à partir de 91/588 ; al-Mawwāq à partir de 21611/973 ; ʿUlaysh à partir de 21614/630.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 314)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01 : 8 fuṣūl ✓ | saw-01 : plan ✓ (0 fiche sur 159) | saw-02 : plan à détailler
Données : plan-p3.js v1.21 figé | plan-p4.js v1.0 | manifeste.js v1.102 | glossaire-p3.js v2.101 | zak-01-p1 à -p12 figés
Quiz : A 2 123 | B 2 123 | C 2 123 | D 2 123 ; dernière réponse : C
Anomalies : dernier n° 1850 (n° 1717 annulé) ; prochain n° = 1851 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 315 = saw-01-01-01 à -08 (8 fiches), Mawāhib t. 2, p. 377–386
Textes attendus : aucun (lecture sur Shamela)
```
