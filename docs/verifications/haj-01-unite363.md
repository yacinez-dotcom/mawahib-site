# Rapport de vérification — unité 363 (2026-12-31) : squelette du livre du pèlerinage, parties 04 à 06

**Unité :** suite du bāb haj-01 : 98 segments, en trois parties, de « وَرُكْنُهُمَا الْإِحْرَامُ » à « وَالْأَكْثَرُ إنْ وَطِئَ ». La suite, à partir de « وَلِلْحَجِّ حُضُورُ جُزْءِ عَرَفَةَ », est à détailler. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 3, p. 7–91 (Shamela 569, pages 1116–1200).
**Croisement :** al-Sharḥ al-kabīr, t. 2, p. 21–36 (Shamela 21604, pages 571–586).
**Témoins :** al-Kharashī (91/653–674) ; al-Mawwāq (21611/1122–1182) ; ʿUlaysh (21614/744–776) ; Mukhtaṣar seul (11355/96–98).

**Fichiers :**
- `data/plan-p5.js` v1.4 (≈ 48 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite363\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
**Découpage :** par thème, comme pour les parties 01 à 03 ; l'ordre du matn est gardé.

| Partie | Contenu | Shamela 569 | Lemmes du « ص » | De plus par partage | Sans « ص » | Segments |
|---|---|---|---|---|---|---|
| haj-01-04 | Entrer en état de pèlerinage : quand, et où | 1116–1153 | 28 | 5 | 0 | 33 |
| haj-01-05 | L'intention, et les trois façons de faire le pèlerinage | 1153–1169 | 32 | 1 | 1 | 34 |
| haj-01-06 | Les sept tours et les sept trajets | 1173–1198 | 29 | 2 | 0 | 31 |
| **Total** | | | **89** | **8** | **1** | **98** |

Le compte vient d'une recherche automatique : 92 passages, moins le lemme qui clôt la partie 03 (1116), celui qui ouvre la suite (1200) et un renvoi d'al-Ḥaṭṭāb à un passage déjà commenté (« كَإِحْرَامِهِ أَوَّلَهُ », 1195). Segment sans « ص » : 05-21b. La fin de 06-20 et celle de 06-25 manquent aussi dans le « ص » ; elles viennent d'al-Dardīr.

## Contrôle des titres arabes
Les 98 `titre_ar` ont été cherchés par outil dans six textes, sans voyelles ni espaces. **Chacun se trouve dans au moins deux textes.**

| Texte | Trouvés sur 98 |
|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 97 |
| ʿUlaysh (matn en tête de page) | 91 |
| Mukhtaṣar seul | 86 |
| « ص » de Mawāhib | 78 |
| al-Kharashī (entre « ص » et « ش ») | 75 |
| al-Mawwāq (mots entre parenthèses) | 68 |

**Voyelles :** comparées par outil dans les cinq textes vocalisés. Les 98 titres s'y retrouvent à l'identique dans au moins un texte.

**Titres français :** ils suivent le matn commenté d'al-Dardīr, lu en entier pour ces trois parties. Le commentaire d'al-Ḥaṭṭāb et la glose d'al-Dasūqī seront lus fiche par fiche.

## Anomalies n° 2115 à 2154

| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 2115 | 04-01 | « ص » : « وَرُكْنُهَا » (« son pilier ») | « وَرُكْنُهُمَا », celui des deux : pèlerinage et ʿoumra |
| 2116 | 04-02 | « ص », al-Mawwāq : « لِآخِرِ ذِي الْحِجَّةِ » | « لِآخِرِ الْحِجَّةِ » ; même sens |
| 2117 | 04-04 | al-Mawwāq, Mukhtaṣar seul : « رَابِع » (« quatrième ») | « رَابِغٍ », le nom du lieu. **Le sens change** |
| 2118 | 04-06b | « ص » : « إلَّا الْمُحْرِمَ », « فَلِتَحْلِيلِهِ » ; al-Mawwāq : « لِتَحَلُّلِهِ » ; al-Kharashī : sans le mot | « إلَّا لِمُحْرِمٍ بِحَجٍّ فَلِتَحَلُّلِهِ » (al-Dardīr, ʿUlaysh) |
| 2119 | 04-07 | « ص », al-Mawwāq, al-Kharashī : « لِلْمُقِيمِ مَكَّةُ » | « لِلْمُقِيمِ بِمَكَّةَ » ; même sens |
| 2120 | 04-08 | « ص » : « نُدُوبُ الْمَسْجِدِ » ; al-Mawwāq, ʿUlaysh, Mukhtaṣar seul : « وَنُدِبَ الْمَسْجِدُ » | « وَنُدِبَ بِالْمَسْجِدِ » ; même sens |
| 2121 | 04-09 | al-Dardīr et le matn de ʿUlaysh : « ذِي التَّفَثِ » (« négligé ») ; al-Mawwāq : « النَّفْثِ » | « ذِي النَّفَسِ », « qui a le temps » : al-Kharashī ; commentaire de ʿUlaysh, qui épelle le mot ; al-Dardīr l'explique lui-même par « سَعَةُ زَمَنٍ ». **Le sens change** |
| 2122 | 04-17 | « ص » : « بِمَا يَمُرُّ » ; « ص », al-Mawwāq : « فَهِيَ » | « يَمُرُّ بِالْحُلَيْفَةِ فَهُوَ أَوْلَى » |
| 2123 | 04-20, 04-21 | « ص », al-Mawwāq : « وَإِزَالَةُ », « وَتَرْكُ » | « وَإِزَالَةِ », « وَتَرْكِ » ; même sens |
| 2124 | 04-22 | al-Kharashī, ʿUlaysh : « لَمْ يَرِدْ » (« n'arrive pas ») | « لَمْ يُرِدْ », « ne veut pas ». **Le sens change** |
| 2125 | 04-23 | Mukhtaṣar seul : « الضرورة » (« la nécessité ») ; al-Mawwāq, ʿUlaysh : « الْمُسْتَطِيعُ » | « الصَّرُورَةَ الْمُسْتَطِيعَ », « celui qui n'a jamais fait le pèlerinage ». **Le sens change** |
| 2126 | 04-24 | « ص » : « وَمَرِيدُهَا » ; al-Dardīr : « لَأَمْرٍ » ; Mukhtaṣar seul : « عادلها » | « وَمُرِيدُهَا », « عَادَ لَهَا لِأَمْرٍ » |
| 2127 | 04-25 | al-Kharashī : « وَالْأَوْجَبُ » (« le plus obligatoire ») | « وَإِلَّا وَجَبَ », « sinon, il est obligatoire ». **Le sens change** |
| 2128 | 04-27 | « ص », al-Mawwāq : « وَلَوْ عَلِمَ » | « وَإِنْ عَلِمَ » ; même sens |
| 2129 | 05-06 | « ص », al-Mawwāq : « لِلْحَجِّ وَالْقِيَاسُ الْقِرَانُ » | « لِحَجٍّ وَالْقِيَاسُ لِقِرَانٍ » ; même sens |
| 2130 | 05-09 | « ص », al-Mawwāq : « وَأَلْغَى » ; ʿUlaysh : « عَمْرَةً » ; al-Dardīr : « حِجَّتَيْنِ » | « وَلَغَا عُمْرَةٌ … فِي حَجَّتَيْنِ » (al-Kharashī) ; même sens |
| 2131 | 05-10 | « ص » : « وَرَفَضَهُ » (« et il l'a abandonné ») | « وَرَفْضُهُ », « et son abandon » |
| 2132 | 05-13 | « ص » : « ثُمَّ قَرَنَ » ; al-Kharashī ajoute « مَعًا » | « ثُمَّ قِرَانٌ بِأَنْ يُحْرِمَ بِهِمَا » |
| 2133 | 05-13b | al-Dardīr, ʿUlaysh, al-Mawwāq : « يُرْدِفُهُ » | « يُرْدِفَهُ », lié à « بِأَنْ » (al-Kharashī, « ص ») ; même sens |
| 2134 | 05-21 | « ص » et les trois témoins : « ثُمَّ تَمَتَّعَ » ; al-Mawwāq : « يُحْرِمَ » | « ثُمَّ تَمَتُّعٌ بِأَنْ يَحُجَّ » (al-Dardīr) |
| 2135 | 05-21b | absent du « ص » ; al-Kharashī : sans « وَقْتَ فِعْلِهِمَا » ; al-Mawwāq : « إقَامَتِهِ » | texte d'al-Dardīr et de ʿUlaysh |
| 2136 | 05-27 | « ص » : « وَلِلْمُتَمَتِّعِ دَمُ عَوْدِهِ » (« la bête de son retour ») | « وَلِلتَّمَتُّعِ عَدَمُ عَوْدِهِ », « ne pas être rentré ». **Le sens s'inverse** |
| 2137 | 05-28 | ʿUlaysh, Mukhtaṣar seul : « مِثْلِهَا » ; « ص » : « مِثْلُهُ » | « مِثْلِهِ » ; même sens |
| 2138 | 05-29 | « ص », al-Mawwāq, al-Kharashī : « لَا بِأَقَلَّ » | « لَا أَقَلَّ » ; même sens |
| 2139 | 05-30 | « ص » : « وَفَعَلَ بَعْضَ » | « وَفِعْلُ بَعْضِ » ; même sens |
| 2140 | 06-02 | « ص », al-Kharashī : « وَالسِّتْرِ » ; ʿUlaysh : « وَالسَّتْرُ » | « وَالسَّتْرِ » ; même sens |
| 2141 | 06-04 à 06-06 | « ص », al-Mawwāq : « وَجَعَلَ الْبَيْتَ », « وَخُرُوجُ » ; « ص », al-Kharashī : « وَسِتَّةُ » | « وَجَعْلِ », « وَخُرُوجِ », « وَسِتَّةِ » : suite des conditions |
| 2142 | 06-07 | al-Kharashī : « وَنَصْبِ الْمُقْبِلِ » (« celui qui arrive ») ; ʿUlaysh : « الْمُقَبِّلِ » | « وَنَصَبَ الْمُقَبِّلُ », « celui qui embrasse ». **Le sens change** |
| 2143 | 06-09 | « ص » : « وَوَلَاءٌ » ; al-Mawwāq : « وَوَلَاءً » (« allégeance ») | « وَوِلَاءً », « à la suite ». **Le sens change** |
| 2144 | 06-10 | « ص » : « إنْ قَطْعَ الْجِنَازَةَ وَنَفَقَةً » | « إنْ قَطَعَ لِجِنَازَةٍ أَوْ نَفَقَةٍ » |
| 2145 | 06-11 | matn de ʿUlaysh : « وَإِنْ فَرَغَ » (« même s'il a fini ») | « إنْ فَرَغَ », « s'il a fini » (tous les autres ; commentaire de ʿUlaysh). **Le sens change** |
| 2146 | 06-18 | « ص » : « وَإِلَّا عَادَ » (« il revient ») | « وَإِلَّا أَعَادَ », « il recommence ». **Le sens change** |
| 2147 | 06-20 | « ص » : seulement les premiers mots ; al-Mawwāq : « بِحَرَامٍ » ; les trois témoins : « يُرَاهِقْ » | « وَلَمْ يُرَاهَقْ وَلَمْ يُرْدِفْ بِحَرَمٍ » (al-Dardīr) |
| 2148 | 06-22 | « ص », al-Mawwāq : « إنْ قَدِمَ وَلَمْ يَعُدْ » (« s'il arrive et ne revient pas ») | « إنْ قَدَّمَ وَلَمْ يُعِدْ », « s'il les a faits trop tôt et ne les refait pas ». **Le sens change** |
| 2149 | 06-24b | « ص » : « فَرِيضَتَهُ » | « فَرْضِيَّتَهُ » ; même sens |
| 2150 | 06-25 | « ص » : « عُمْرَتِهِ حَرَامًا » ; al-Kharashī, Mukhtaṣar seul : « حَرَمًا » ; Mukhtaṣar seul : « وافتد » ; fin absente du « ص » | « طَوَافُ عُمْرَةٍ حِرْمًا وَافْتَدَى لِحَلْقِهِ » (al-Dardīr, ʿUlaysh) |
| 2151 | 06-26 | « ص » : « فَقَارَنَ » | « فَقَارِنٌ » ; même sens |
| 2152 | 06-28 | « ص » : « وَالْإِفَاضَةَ » ; les trois témoins : « وَالْإِفَاضَةُ » ; al-Kharashī : sans « وَلَا دَمَ » | « وَالْإِفَاضَةِ », à la suite de « كَطَوَافِ » (al-Dardīr) |
| 2153 | 06-29 | « ص », al-Mawwāq : « حَلَالًا » ; al-Mawwāq : « الطَّيِّبُ » | « حِلًّا », « الطِّيبُ » ; même sens |
| 2154 | 06-29b | « ص » : « وَإِلَّا كَثُرَ » (« sinon, il est nombreux ») | « وَالْأَكْثَرُ », « et la majorité ». **Le sens change** |

Toutes sont résolues. Dernier n° 2154 (n° 1717 annulé), soit 2 153 anomalies ; prochain n° = 2155. Non résolues : 64, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Citer chaque anomalie dans l'alerte de sa fiche.**
- **Khalīl n'est pas toujours l'avis retenu.** D'après la lecture d'al-Dardīr et d'al-Dasūqī, à confirmer fiche par fiche :
  - 04-01, 05-04 : l'intention seule suffit (21604/571, 576) ;
  - 04-04 : à Rābigh, pas déconseillé (572) ;
  - 04-16 : par la mer, une seule mer est concernée (573) ;
  - 04-23 : pas de bête (574–575) ;
  - 04-25b : aller à La Mecque compte comme vouloir un rite (575) ;
  - 05-25 : bête recommandée dans tous les cas (579) ;
  - 05-31 : condition non exigée (580) ;
  - 05-32 : bête due définitivement au lancer des cailloux (580) ;
  - 06-06 : passer en dehors de tout le Ḥijr (581) ;
  - 06-15 : on recommence (582) ;
  - 06-18 : sans foule, la bête est due (583) ;
  - 06-29b : phrase de Khalīl corrigée (586).
- **04-25 :** « أَسَاءَ » désigne ici un péché.
- **04-16 :** l'avion n'est pas traité dans ces textes : le dire, sans rien déduire.
- **04-22 :** relève en partie de l'esclavage, disparu.
- **04-18 :** règles et entrée en état de pèlerinage : exemple sobre.
- **05-13 à 05-21b :** expliquer les trois façons dès la première fiche, avec les mêmes mots partout.

## Contrôles techniques
- `node --check` : plan-p5.js : OK. 179 segments pour haj-01, identifiants tous distincts.
- `verif.js` (haj) : erreurs 0.
- Contrôle du site : 2 353 fiches chargées, erreurs 0, erreurs JS 0, aucune anomalie nouvelle ; les trois parties apparaissent dans le menu. Les pages des fiches n'ont pas été rendues de nouveau.
- Quiz inchangés : A 2 396 | B 2 396 | C 2 396 | D 2 396.

## Verdict
Parties 04 à 06 de haj-01 détaillées : 98 segments.

## Suite
Prochaine unité : 364 = fiches haj-01-04-01 à -06b (7 fiches), dans un nouveau fichier `data/lecons/haj/haj-01-p4.js` (manifeste à compléter). Sources : Mawāhib t. 3, p. 7–26 (569/1116–1135) ; al-Dardīr / al-Dasūqī t. 2, p. 21–22 (21604/571–572) ; al-Kharashī à partir de 91/653 ; al-Mawwāq à partir de 21611/1122 ; ʿUlaysh à partir de 21614/744.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 363)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -03 ✓ (81 fiches) | haj-01-04 à -06 : plan ✓ (0 fiche sur 98) | suite de haj-01 à détailler
Données : plan-p5.js v1.4 | manifeste.js v1.115 | glossaire-p4.js v1.9 | haj-01-p3.js v1.3 figé
Quiz : A 2 396 | B 2 396 | C 2 396 | D 2 396 ; dernière réponse : B
Anomalies : dernier n° 2154 (n° 1717 annulé) ; prochain n° = 2155 ; alertes en attente : 8
Prochaine unité : 364 = haj-01-04-01 à -06b
Textes attendus : aucun (lecture sur Shamela)
```
