# Rapport de vérification — unité 293 (2026-12-26) : squelette du faṣl zak-01-06, les mines et les trésors enfouis

**Unité :** squelette de zak-01-06 : 22 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 334–342 (Shamela 569, pages 884–892).
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 486–492 (Shamela 21604, pages 485–491).
**Témoins :** al-Kharashī (91/561–566) ; al-Mawwāq (21611/920–928) ; ʿUlaysh (21614/600–605) ; Mukhtaṣar seul (11355/85–86).

**Fichiers :**
- `data/plan-p3.js` v1.17 (≈ 164 Ko) ; le titre du faṣl zak-01-05 dit maintenant « biens d'un waqf » au lieu de « biens légués » (suite de la correction de l'unité 291) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite293\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
- **Composition :** les 19 lemmes du « ص », en 19 numéros (02 est découpé en 02 et 02b), et 2 segments sans « ص » (11b, 14b), pris dans le matn d'al-Dardīr.
- **Contenu :**
  - 01 à 06 : quelle mine est soumise à la zakât, à qui elle revient, ce que l'on additionne ;
  - 07 à 09 : confier l'exploitation à d'autres ;
  - 10 à 13 : la pépite pure et le trésor enfoui, dont on donne le cinquième ;
  - 14 à 17 : la recherche du trésor, et à qui va le reste ;
  - 18, 19 : l'objet trouvé, et ce que la mer rejette.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 22 | Écarts |
|---|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 22 | aucun |
| ʿUlaysh (matn seul) | 22 | aucun |
| Mukhtaṣar seul | 21 | 16, coupé par une note de l'éditeur |
| al-Kharashī (« ص ») | 15 | matn abrégé ou coupé par le commentaire ; 07 (n° 1734) ; 09 (n° 1735) ; 13 (n° 1738) |
| al-Mawwāq (mots entre parenthèses) | 16 | 05 et 06 absents ; 07 (n° 1734) ; 09 (n° 1735) ; 14b, 15 (n° 1739) |
| « ص » de Mawāhib | 15 | 04, 07, 14, 15 cités en partie ; 09 (n° 1735) ; 11b, 14b sans « ص » |

Ce contrôle ne porte pas sur les voyelles ; elles ont été comparées à la lecture. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr.

## Anomalies n° 1729 à 1739

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1729 | 01 | « ص » (569/884) et al-Mawwāq (21611/920) : « مَعْدِنٌ عَيْنٌ ». | **Corrigé** d'après al-Dardīr et al-Kharashī : « مَعْدِنُ عَيْنٍ », « une mine d'or ou d'argent ». |
| 1730 | 02 | « ص » (569/884) : « بِأَرْضٍ مُعَيَّنٍ ». | **Corrigé** d'après les autres textes : « بِأَرْضِ مُعَيَّنٍ », « la terre d'une personne donnée ». |
| 1731 | 02b, 16 | « ص », al-Mawwāq et ʿUlaysh : « لِمَصَالِحَ », « pour des intérêts » ; al-Kharashī : « لِمُصَالِحٍ ». En 16, « الْمُصَالِحِينَ » partout sauf chez al-Dardīr. | **Précisé** d'après al-Dardīr : « لِمُصَالَحٍ », « الْمُصَالَحِينَ », les gens avec qui l'on a fait la paix. |
| 1732 | 03 | « ص » (569/886) : « وَضَمَّ بَقِيَّةِ ». | **Corrigé** d'après les autres textes : « وَضُمَّ بَقِيَّةُ ». |
| 1733 | 04 | Al-Ḥaṭṭāb (569/886) cite « لَا عِرْقَ لِآخَرَ ». | **Corrigé** d'après al-Dardīr, al-Mawwāq, ʿUlaysh et le Mukhtaṣar : « وَلَا عِرْقٌ آخَرُ ». |
| 1734 | 07 | « ص » (569/888) : « بِأُجْرَةِ غَيْرِ نَقْدٍ ». Al-Ḥaṭṭāb, al-Kharashī et al-Mawwāq : « وَعَلَى أَنَّ », « et à condition que ». | **Corrigé** : « بِأُجْرَةٍ ». **Précisé** d'après al-Dardīr, ʿUlaysh et le Mukhtaṣar : « عَلَى أَنَّ ». Le « وَ » change la lecture d'al-Ḥaṭṭāb : à expliquer dans la fiche. |
| 1735 | 09 | « ص », al-Kharashī et al-Mawwāq : « وَبِجُزْءٍ ». | **Précisé** d'après al-Dardīr, ʿUlaysh et le Mukhtaṣar : « وَفِي بِجُزْءٍ ». Même sens. |
| 1736 | 10 | « ص » (569/889) : « نُدْرَتِهِ ». | **Corrigé** : al-Dardīr et ʿUlaysh donnent la voyelle en toutes lettres : « نَدْرَتِهِ ». |
| 1737 | 11, 18 | « ص » et al-Kharashī : « دِفْنٌ جَاهِلِيٌّ » ; ʿUlaysh et al-Mawwāq : « دَفْنُ ». | **Corrigé** d'après al-Dardīr et Ibn Ḥajar (cité par al-Ḥaṭṭāb), qui donnent la voyelle en toutes lettres : « دِفْنُ جَاهِلِيٍّ », « ce qui est enfoui ». |
| 1738 | 13 | « ص » (569/889) : « أَوْ عَمِلَ » ; al-Kharashī : « لِكَبِيرَةِ نَفَقَةٍ ». | **Corrigé** d'après al-Dardīr : « أَوْ عَمَلٍ », « لِكَبِيرِ ». Autre copie, « تَحْصِيلِهِ », jugée plus claire par al-Dardīr : à signaler dans la fiche. |
| 1739 | 14b, 15 | Al-Mawwāq (21611/927) : « وَبَاقِيهَا » ; « وَإِلَّا فَلَوْ وَجَدَهُ ». | **Corrigé** d'après les autres textes : « وَبَاقِيهِ » ; « فَلِوَاجِدِهِ ». |

Total : dernier n° 1739 (n° 1717 annulé), soit 1 738 anomalies ; prochain n° = 1740. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **04 :** deux mines exploitées en même temps : l'école ne les additionne pas selon al-Qarāfī ; Ibn Rushd les additionne. À exposer.
- **05 :** al-Dardīr dit retenu l'avis qui ajoute la somme ; al-Ḥaṭṭāb pense aussi que Khalīl aurait dû s'en tenir à lui.
- **07 :** al-Ḥaṭṭāb et Ibn Ghāzī ne découpent pas la phrase de la même façon.
- **09 :** al-Dardīr : chacun des deux avis a été préféré par des savants.
- **13 :** les frais de voyage : Khalīl les écarte ; al-Dardīr dit plus fort l'avis qui les compte.
- **14b :** terre achetée : le trésor est au vendeur (al-Dardīr ; al-Ḥaṭṭāb d'après Ibn ʿArafa).
- **18 :** sans marque visible, on suppose le trésor antérieur à l'islam.
- Droit ancien : 12 (esclave), 02, 02b, 14b, 16, 17 (statut des terres). Les textes ne disent rien des lois d'aujourd'hui sur les mines et les découvertes : le dire en alerte.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 22 identifiants, tous distincts, en ordre, numéros 01 à 19 sans trou.
- Contrôle du site : 1 933 fiches chargées, erreurs 0, anomalies 0. Les pages des fiches n'ont pas été rendues de nouveau, sauf la synthèse zak-01-05-syn.
- Quiz inchangés : A 1 997 | B 1 997 | C 1 997 | D 1 997.

## Verdict
Faṣl zak-01-06 détaillé : 22 segments.

## Suite
Prochaine unité : 294 = fiches zak-01-06-01, -02, -02b, -03, -04, -05, -06 (7 fiches), à la suite dans `zak-01-p8.js`. Sources : Mawāhib t. 2, p. 334–338 (Shamela 569/884–888) ; al-Dardīr / al-Dasūqī t. 1, p. 486–488 (21604/485–487) ; al-Kharashī à partir de 91/561 ; al-Mawwāq à partir de 21611/920 ; ʿUlaysh à partir de 21614/600. Ensuite : 295 = 07 à 13 (8 fiches) ; 296 = 14 à 19 (7 fiches) ; 297 = synthèse et audit.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 293)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -05 ✓ | zak-01-06 : plan ✓ (0 fiche sur 22)
Données : plan-p3.js v1.17 | manifeste.js v1.97 | glossaire-p3.js v2.84 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.3
Quiz : A 1 997 | B 1 997 | C 1 997 | D 1 997 ; dernière réponse : C
Anomalies : dernier n° 1739 (n° 1717 annulé) ; prochain n° = 1740 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 294 = zak-01-06-01 à -06 (7 fiches), Mawāhib t. 2, p. 334–338
Textes attendus : aucun (lecture sur Shamela)
```
