# Rapport de vérification — unité 340 (2026-12-27) : squelette du bāb saw-02 (la retraite à la mosquée)

**Unité :** squelette du bāb saw-02 : 62 segments, en quatre parties. Aucune fiche. C'est le second et dernier bāb du livre du jeûne.
**Source :** Mawāhib al-Jalīl, t. 2, p. 454–464 (Shamela 569, pages 1004–1014). La page suivante ouvre le livre du pèlerinage.
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 541–552 (Shamela 21604, pages 540–551).
**Témoins :** al-Kharashī (91/620–633) ; al-Mawwāq (21611/1051–1067) ; ʿUlaysh (21614/685–707) ; Mukhtaṣar seul (11355/93–94).

**Fichiers :**
- `data/plan-p4.js` v1.1 (≈ 59 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite340\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
**Découpage :** Khalīl ne coupe pas ce bāb en fuṣūl. Les quatre parties sont un découpage par thème ; l'ordre du matn est gardé.

| Partie | Contenu | Pages (t. 2) | Lemmes du « ص » | Sans « ص » | Segments |
|---|---|---|---|---|---|
| saw-02-01 | Ce qu'est la retraite, et ce qui la rend valable | 454–457 | 11 | 5 | 16 |
| saw-02-02 | L'accord des proches, le vœu et la durée | 458–460 | 8 | 8 | 16 |
| saw-02-03 | Ce qui est déconseillé, ce qui est permis | 461–463 | 10 | 6 | 16 |
| saw-02-04 | Ce qui est recommandé, la nuit du destin, reprendre sa retraite | 463–464 | 5 | 9 | 14 |
| **Total** | | | **34** | **28** | **62** |

Le compte de 34 lemmes vient d'une recherche automatique dans les pages 1004 à 1014.

## Contrôle des titres arabes
Les 62 `titre_ar` ont été cherchés par outil dans six textes, d'abord sans voyelles ni espaces.

| Texte | Trouvés sur 62 |
|---|---|
| ʿUlaysh (matn en tête de page) | 61 |
| Mukhtaṣar seul | 60 |
| Matn d'al-Dardīr (mots entre parenthèses) | 57 |
| al-Mawwāq (mots entre parenthèses) | 55 |
| al-Kharashī (entre « ص » et « ش ») | 45 |
| « ص » de Mawāhib | 26 |

Chacun se trouve dans au moins deux textes. **Voyelles :** chacun se retrouve aussi à l'identique, voyelles comprises, dans au moins un des cinq textes vocalisés. Les écarts viennent des anomalies ci-dessous, de mots coupés par le commentaire ou de citations partielles.

**Titres français :** ils suivent le matn commenté d'al-Dardīr, lu en entier pour ce bāb. Le commentaire d'al-Ḥaṭṭāb et la glose d'al-Dasūqī seront lus fiche par fiche.

## Anomalies n° 1909 à 1928

| N° | Segment | Constat | Retenu |
|---|---|---|---|
| 1909 | 01-05 | al-Mawwāq : « وَتَجِبُ بِالْجَامِعِ » ; al-Dardīr : « فَرَضَهُ الْجُمُعَةَ » | « فَرْضُهُ الْجُمُعَةُ وَتَجِبُ بِهِ فَالْجَامِعُ » (ʿUlaysh) |
| 1910 | 01-08 | « ص » : « وَلَا جِنَازَتِهِمَا » ; al-Kharashī, ʿUlaysh : « جِنَازَتُهُمَا » ; Mukhtaṣar seul : « جنازيهما » | « لَا جِنَازَتِهِمَا » (al-Dardīr, al-Mawwāq) |
| 1911 | 01-11 | « ص » : « وَقُبْلَةٌ بِشَهْوَةٍ » | « وَقُبْلَةِ شَهْوَةٍ » (tous les autres) |
| 1912 | 01-11b | al-Mawwāq ajoute « أَوْ نَائِمَةٍ », « ou endormie » ; al-Dardīr : « نَاسِيَةً » | « نَاسِيَةٍ », sans l'ajout |
| 1913 | 02-02 | « ص », al-Kharashī : « عِدَّةً » ; al-Mawwāq, ʿUlaysh : « عِدَّةٌ » | « عِدَّةٍ » (al-Dardīr) ; même sens |
| 1914 | 02-03 | al-Dardīr ajoute « وَفَاؤُهُ » | sans l'ajout ; même sens |
| 1915 | 02-07 | « ص », al-Kharashī : « النَّهَارُ » | « النَّهَارِ » (al-Dardīr, al-Mawwāq, ʿUlaysh) |
| 1916 | 02-08 | « ص » ajoute « لَهُ » | sans l'ajout |
| 1917 | 02-09 | « ص », al-Mawwāq : « لِنَذْرِ » | « لِنَاذِرِ » (al-Dardīr et les autres) |
| 1918 | 03-02 | « ص » et les trois témoins : « غَيْرُ مَكْفِيٍّ » | « غَيْرَ مَكْفِيٍّ » (al-Dardīr) ; même sens |
| 1919 | 03-03 | « ص » : « وَإِنْ كَثُرَ » (« **même** s'il écrit beaucoup ») | « إنْ كَثُرَ », « **si** c'est beaucoup » (tous les autres). **Le sens change** |
| 1920 | 03-04 | « ص » : « وَفِعْلٌ غَيْرُ ذِكْرٍ » | « وَفِعْلُ غَيْرِ ذِكْرٍ » |
| 1921 | 03-06 | « ص » : « وَتَرَتُّبِهِ » ; al-Dardīr ajoute « أَنَّهُ » et signale une copie : « لِلْإِقَامَةِ » | « وَتَرَتُّبُهُ لِلْإِمَامَةِ » |
| 1922 | 03-07 | al-Mawwāq : « يَلُذْ » ; ʿUlaysh : « يَلَدَّ » | « يَلُدَّ » (« ص », al-Dardīr) |
| 1923 | 03-11 | « ص », al-Kharashī : « وَتَجْفِيفِهِ » ; al-Dardīr : « غُسْلِ » | « غَسْلِ ثَوْبِهِ أَوْ تَجْفِيفِهِ » (al-Mawwāq, ʿUlaysh) |
| 1924 | 04-02 | « ص » : « وَمُكْثُ لَيْلَةِ الْعِيدِ » | « وَمُكْثُهُ لَيْلَةَ الْعِيدِ » ; même sens |
| 1925 | 04-02c | al-Kharashī : « عَشْرَةَ أَيَّامٍ » ; ʿUlaysh : « عَشْرَةٍ » | « عَشَرَةٍ » (al-Dardīr, al-Mawwāq) ; même sens |
| 1926 | 04-03b | al-Mawwāq : « الْأَوَاخِرِ » | « الْأَخِيرِ » ; même sens |
| 1927 | 04-05b | al-Dardīr : « وَيَؤُمُّهُ » (« et il le dirige ») | « وَيَوْمَهُ », « et son jour » |
| 1928 | 04-06 | « ص », ʿUlaysh, Mukhtaṣar seul : « لَمْ يُعِدْهُ » (« il ne le refait pas ») | « لَمْ يُفِدْهُ », « cela ne lui sert à rien » (al-Dardīr, al-Kharashī, al-Mawwāq). **Le sens change** |

Toutes sont résolues. Dernier n° 1928 (n° 1717 annulé), soit 1 927 anomalies ; prochain n° = 1929. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Citer chaque anomalie dans l'alerte de sa fiche.**
- **Khalīl n'est pas toujours l'avis retenu.** Al-Dardīr le corrige ou le précise en : 02-08, 03-06 (être imam : permis, et même recommandé), 04-02 (la nuit de la fête au milieu de la retraite), 04-02b (entrer avant le coucher : obligatoire selon l'avis le plus fort ; et entrer avant l'aube ne suffit pas), 04-02c, 04-04e (sortir ou non).
- **01-07, 01-08 :** les parents malades ou décédés : sujet sensible ; ton doux, règle exacte.
- **01-08c :** quitter l'islam : ne garder que l'effet sur la retraite ; aucune peine reprise.
- **01-09b, 01-11, 01-11b, 02-01 à 02-02b :** mots simples et pudiques ; 02-02 et 02-02b touchent au divorce et au veuvage.
- **Droit ancien :** 02-03 et 02-03b (en entier), 02-01 (pour l'esclave).
- **Santé (04-04c à 04-04e) :** perte de connaissance ou de raison : rappeler qu'un malaise relève d'abord des secours et du médecin.
- **Silences modernes à signaler :** téléphone, travail à distance, mosquées fermées la nuit.

## Contrôles techniques
- `node --check` : plan-p4.js : OK. 234 identifiants dans ce fichier, tous distincts.
- Contrôle du site : 2 210 fiches chargées, erreurs 0, anomalies 0, erreurs JS 0 ; les 62 titres sont dans le menu, marqués « à venir » ; menu regardé à l'écran. Les pages des fiches n'ont pas été rendues de nouveau.
- Quiz inchangés : A 2 273 | B 2 271 | C 2 271 | D 2 267.

## Verdict
Bāb saw-02 détaillé : 62 segments.

## Suite
Prochaine unité : 341 = fiches saw-02-01-01 à -08 environ, dans un nouveau fichier, `data/lecons/saw/saw-02-p1.js` (manifeste à compléter). Sources : Mawāhib t. 2, p. 454–456 (569/1004–1006) ; al-Dardīr / al-Dasūqī t. 1, p. 541–543 (21604/540–542) ; al-Kharashī à partir de 91/620 ; al-Mawwāq à partir de 21611/1051 ; ʿUlaysh à partir de 21614/685.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 340)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02 : plan ✓ (0 fiche sur 62)
Données : plan-p4.js v1.1 | manifeste.js v1.109 | glossaire-p3.js v2.121 | saw-01-p1 à p7 figés
Quiz : A 2 273 | B 2 271 | C 2 271 | D 2 267 ; dernière réponse : D
Anomalies : dernier n° 1928 (n° 1717 annulé) ; prochain n° = 1929 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 341 = saw-02-01-01 et suivantes, Mawāhib t. 2, p. 454–456
Textes attendus : aucun (lecture sur Shamela)
```
