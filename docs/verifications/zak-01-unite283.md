# Rapport de vérification — unité 283 (2026-12-25) : squelette du faṣl zak-01-05, marchandises, argent confié, biens légués et effet des dettes

**Unité :** squelette de zak-01-05 : 58 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 318–334 (Shamela 569, pages 868–884).
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 472–486 (Shamela 21604, pages 471–485).
**Témoins :** al-Kharashī (91/549–561) ; al-Mawwāq (21611/898–919) ; ʿUlaysh (21614/580–599) ; Mukhtaṣar seul (11355/83–84).

**Fichiers :**
- `data/plan-p3.js` v1.14 ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite283\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
- **Composition :** les 34 lemmes du « ص » (le plan en annonçait 33), en 33 numéros, et 24 segments sans « ص », pris dans le matn d'al-Dardīr.
  - 06 réunit deux lemmes qui se répètent (« فَكَالدَّيْنِ إنْ رَصَدَ بِهِ السُّوقَ », puis « فَكَالدَّيْنِ »).
  - 33 et 33b viennent d'un seul lemme.
- **Contenu :**
  - 01 à 05b : quelles marchandises sont soumises à la zakât ;
  - 06 à 12 : les deux façons de faire du commerce : attendre un bon prix, ou vendre au fil des jours ;
  - 13 à 22b : l'argent confié à un commerçant contre une part du gain ;
  - 23 à 27 : quand les dettes dispensent de la zakât ;
  - 28 à 30b : les biens qui couvrent la dette ;
  - 31 à 33c : les biens légués à une fondation.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 58 | Écarts |
|---|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 57 | 10c (« وَزِيَادَتُهُ ») |
| ʿUlaysh (matn seul) | 55 | 06, 21 (n° 1666) ; 13 (n° 1659) |
| Mukhtaṣar seul | 53 | 10, 10d, 33c (n° 1667) ; 13 (n° 1659) ; 14 (n° 1660) |
| al-Kharashī (« ص ») | 45 | matn abrégé ou coupé par le commentaire ; 09 (n° 1657) ; 23, mots dans un autre ordre |
| al-Mawwāq | 43 | 20 à 22b dans une parenthèse coupée par la page ; 30b (« وَمَدِينُ ») ; 09, 10d, 10e, 13, 14, 25b, 25c, 26, 29, 33 altérés ou différents |
| « ص » de Mawāhib | 17 | le « ص » ne cite souvent qu'une partie du segment ; 24 segments sans « ص » |

Chaque titre est présent en entier dans un texte au moins. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr. Ce contrôle ne porte pas sur les voyelles ; elles ont été comparées à la lecture.

## Anomalies n° 1653 à 1669

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1653 | 02 | « ص » (569/868) : « وَالْأَرْجَحِ ». | **Précisé** : « وَالْمُرَجَّحِ », comme les cinq autres textes. |
| 1654 | 05 | « ص » (569/870) : « وَبَيْعٌ بِعَيْنٍ », « une vente ». | **Corrigé** d'après les autres textes : « وَبِيعَ », « elle a été vendue ». |
| 1655 | 06 | Al-Dardīr (21604/473) : « السُّوقُ », sujet. | **Corrigé** d'après « ص », al-Mawwāq et ʿUlaysh : « السُّوقَ ». |
| 1656 | 07b | Al-Dardīr, al-Kharashī et le Mukhtaṣar : « النَّقْدُ الْحَالُّ الْمَرْجُوُّ ». | **Corrigé** d'après al-Mawwāq et ʿUlaysh : « النَّقْدَ الْحَالَّ الْمَرْجُوَّ » (qualifie « وَدَيْنَهُ »). |
| 1657 | 09 | « ص » (569/872), al-Kharashī et al-Mawwāq : « كَسِلْعَةٍ », « comme une marchandise ». | **Précisé** d'après al-Dardīr, ʿUlaysh et le Mukhtaṣar : « كَسِلَعِهِ », « comme ses marchandises ». |
| 1658 | 10d, 10e | Al-Mawwāq (21611/906) : « بِعَجْزٍ », « وَإِنْ انْتَقَلَ », « أَوْلَى لِلتِّجَارَةِ ». ʿUlaysh et al-Kharashī : « الْمَدَارُ ». | **Corrigé** d'après al-Dardīr : « يَعْجِزُ », « وَانْتَقَلَ », « أَوَّلًا », « الْمُدَارُ ». |
| 1659 | 13 | « ص » (569/875), al-Mawwāq, ʿUlaysh et le Mukhtaṣar : « إنْ أَدَارَ », le propriétaire seul. | **Précisé** d'après al-Dardīr et al-Kharashī : « إنْ أَدَارَا » ; al-Dardīr l'explique par « le propriétaire et le commerçant ». Variante à signaler dans la fiche. |
| 1660 | 14 | Al-Mawwāq (21611/908) et le Mukhtaṣar : « لِسَنَةِ الْفَضْلِ », « l'année du surplus ». | **Corrigé** d'après al-Dardīr et ʿUlaysh : « الْفَصْلِ », « la séparation ». |
| 1661 | 25c | Al-Dardīr (21604/481) : « إنْ حَكَمَ بِهَا » ; al-Mawwāq : « بِهِ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « إنْ حُكِمَ بِهَا ». |
| 1662 | 26 | « ص » (569/879) et al-Mawwāq (21611/913) : « إنْ لَمْ يَتَقَدَّمْ ». | **Précisé** : al-Dardīr connaît cette copie et la corrige en « وَإِنْ لَمْ » ; il retient « إنْ تَقَدَّمَ », comme ʿUlaysh et le Mukhtaṣar. À expliquer dans la fiche. |
| 1663 | 29 | Al-Dardīr, al-Kharashī, al-Mawwāq et le Mukhtaṣar : « مُخْدِمٍ ». | **Corrigé** : ʿUlaysh (21614/595) donne la voyelle en toutes lettres : « مُخْدَمٍ ». |
| 1664 | 30 | « ص » (569/881) : « أَوْ لِكَمُؤَجِّرٍ نَفْسِهِ », sans « مَرَّ ». Al-Dardīr : « لِكَمُؤَجِّرٍ نَفْسَهُ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « أَوْ مَرَّ لِكَمُؤَجِّرِ نَفْسِهِ ». |
| 1665 | 30b | Les cinq textes : « مَحْرَمِيَّةٌ ». | **Précisé par le sens** : « مُحَرَّمِيَّةٌ », du mois d'al-Muḥarram (al-Dardīr, 21604/484). Aucun texte ne porte ces voyelles. |
| 1666 | 06, 21 | ʿUlaysh (21614/582, 591) : « لِمَنْ رَصَدَ » ; « كَانَا », un « وَ » en moins. | **Corrigé** d'après les autres textes : « إنْ رَصَدَ » ; « وَكَانَا ». |
| 1667 | 10, 10d, 33c | Mukhtaṣar (11355/83–84) : « وتؤولت المدونة » ; « والقمح المرتجع » ; « بالمعينينق ». | **Corrigé** d'après les autres textes. |
| 1668 | 25b, 29, 33 | Al-Mawwāq (21611/913, 915, 918) : « زَوْجِهِ » ; « إلَى أَجَلٍ », « مَرْجِعُهُ » ; « غَيْرِهَا مُعَيَّنِينَ ». | **Corrigé** d'après les autres textes : « زَوْجَةٍ » ; « لِأَجَلٍ », « مَرْجِعُهَا » ; « غَيْرِ مُعَيَّنِينَ ». |
| 1669 | 03 | ʿUlaysh (21614/581) et le Mukhtaṣar : « أَوْ كَانَ كَأَصْلِهِ », « ou bien ». | **Corrigé** d'après « ص » et les trois autres textes : « وَكَانَ », « et » : c'est une condition de plus. |

Total : 1 669 ; prochain n° = 1670. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **10 :** al-Dardīr dit faible la seconde lecture (estimer l'argent prêté).
- **10b :** al-Dardīr juge que la première lecture (la date de l'argent de départ) mérite d'être suivie.
- **10d :** autre copie, « وَالْفَسْخُ » (la vente annulée) au lieu de « وَالْقَمْحُ » (le blé).
- **18 :** al-Dardīr dit la phrase de Khalīl inexacte : cette zakât est due par le propriétaire de l'argent. Les deux lectures portent sur le troupeau présent (17).
- **29e :** al-Dardīr lit « يَحِلَّ » ; al-Kharashī lit « يَحُلْ ». Même sens.
- **30 :** al-Dardīr dit muʿtamad l'avis de Khalīl, contre celui que préfère al-Ujhūrī.
- **33, 33b :** al-Dardīr dit faible la distinction de Khalīl. La doctrine : on compte le tout, au nom du fondateur. À mettre dans la règle pratique, avec une alerte.
- **13 à 22b, 30, 30b :** cas chiffrés, à recalculer ; exemples simples indispensables.
- Droit ancien (esclaves) : 10d, 18, 24b, 29, 29d.
- Les textes ne parlent pas des sociétés, des actions, des stocks ni des crédits d'aujourd'hui : le dire en alerte si besoin.

## Contrôles techniques
- `node --check` : plan-p3.js : OK (≈ 157 Ko).
- 58 identifiants, tous distincts, en ordre, numéros 01 à 33 sans trou.
- Contrôle du site : 1 875 fiches, erreurs 0, anomalies 0 ; 185 pages de la zakât rendues, erreurs JS 0.
- Quiz inchangés : A 1 937 | B 1 937 | C 1 937 | D 1 937.

## Verdict
Faṣl zak-01-05 détaillé : 58 segments.

## Suite
Prochaine unité : 284 = fiches zak-01-05-01, -01b, -01c, -02, -02b, -03, -04, -05 (8 fiches). Sources : Mawāhib t. 2, p. 318–320 (Shamela 569/868–870) ; al-Dardīr / al-Dasūqī t. 1, p. 472–473 (21604/471–472) ; al-Kharashī à partir de 91/549 ; al-Mawwāq à partir de 21611/898 ; ʿUlaysh à partir de 21614/580. Le faṣl demande environ 8 unités.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 283)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : plan ✓ (0 fiche sur 58)
Données : plan-p3.js v1.14 | manifeste.js v1.95 | glossaire-p3.js v2.76 | zak-01-p1 à -p5 figés | zak-01-p6.js v1.2
Quiz : A 1 937 | B 1 937 | C 1 937 | D 1 937 ; dernière réponse : B
Anomalies : 1 669 ; prochain n° = 1670 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 284 = zak-01-05-01 à -05 (8 fiches), Mawāhib t. 2, p. 318–320
Textes attendus : aucun (lecture sur Shamela)
```
