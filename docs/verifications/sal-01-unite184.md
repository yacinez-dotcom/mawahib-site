# Rapport de vérification — unité 184 (2026-12-19) : squelette du faṣl sal-01-15 (la prière du voyageur)

**Unité :** squelette du faṣl sal-01-15 (« فَصْلٌ سُنَّ لِمُسَافِرٍ غَيْرِ عَاصٍ بِهِ وَلَاهٍ … », la prière du voyageur et la réunion des prières) : 73 segments.
**Sources :**
- Mawāhib al-Jalīl, t. 2, p. 139–158 (Shamela 569, pages 689–708) ;
- Mukhtaṣar seul : Shamela 11355, pages 56–57.

**Croisement :** al-Sharḥ al-kabīr (matn), t. 1, p. 358–372 (Shamela 21604, pages 357–371).
**Témoin :** al-Kharashī (91/410–426, lemmes).
**Fichiers :**
- `data/plan-p2.js` v1.18 (faṣl sal-01-15, ≈ 153 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite184\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1215 et 1216, ci-dessous), précisées.

## Squelette sal-01-15
- **Composition :** 73 segments :
  - 42 lemmes du « ص » de Mawāhib (p. 139–158). Ce nombre est celui que donnait déjà `data/plan.js` (« 42 segments »). Le lemme 26 (« وَالْأَصَحُّ إعَادَتُهُ كَمَأْمُومِهِ بِوَقْتٍ ») est coupé entre les pages Shamela 701 et 702 ; deux lemmes (« إنْ عَدَّى … », « وَالْأَصَحُّ … ») n'ont pas la ponctuation habituelle et ont été repérés à la main.
  - 31 segments absents du « ص », pris dans le matn d'al-Dardīr et contrôlés sur le Mukhtaṣar seul et sur les lemmes d'al-Kharashī. Ils portent les suffixes b, c… du lemme qui les précède.
- **Début et fin :**
  - Le faṣl commence à Mawāhib 569/689 (t. 2, p. 139) et à al-Dardīr 21604/357 (« فَصْلٌ فِي أَحْكَامِ صَلَاةِ السَّفَرِ »).
  - Il s'arrête avant « فَصْلٌ شَرْطُ الْجُمُعَةِ … » (sal-01-16 ; Mawāhib 569/708, al-Dardīr 21604/371).
- **Contenu :** la distance et le début du raccourcissement (01–09) ; les prières raccourcies et ceux qui ne raccourcissent pas (10–17b) ; ce qui met fin au voyage, dont l'intention de séjourner quatre jours (18–22d) ; voyageur et résident l'un derrière l'autre, compléter ou raccourcir par erreur (23–31b) ; le retour (32–33) ; la réunion du ẓuhr et du ʿaṣr en voyage (34–36) ; la réunion du maghrib et de la ʿishāʾ pour la pluie (37–42).
- **Lemmes complétés (11) :** 10, 15, 19, 20, 22, 30, 34, 36, 37, 40 et 42. Le « ص » ne cite souvent que la fin d'une phrase de Khalīl ; le début ou la fin manquante est pris chez al-Dardīr, et le commentaire de chaque segment l'indique.
- **Contrôle :** chaque `titre_ar` a été cherché tel quel dans Mawāhib (partie du « ص »), dans le matn d'al-Dardīr (avec et sans voyelles), chez al-Kharashī et (sans voyelles) dans le Mukhtaṣar seul :
  - les 42 fragments du « ص » figurent mot pour mot dans Mawāhib ;
  - 69 des 73 segments figurent dans le matn d'al-Dardīr sans voyelles ; les 4 autres (26b, 37b, 40, 41) sont des variantes notées. Avec les voyelles, les autres écarts (11, 13, 34, 34b, 40b…) sont notés eux aussi (n° 1215, 1216) ;
  - 65 des 73 figurent dans le Mukhtaṣar seul ; les 8 autres s'expliquent par des fautes de cette édition (17, 21d, 29b, 42), par la coupure de page (26b) ou par les variantes déjà notées (37b, 40, 41) (n° 1215, 1216).

## Anomalies n° 1215 et 1216

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1215 | 02, 07, 08, 11, 13, 16, 27, 28, 36, 39, 40, 41 | Le « ص » de Mawāhib diffère d'al-Dardīr (voyelles ou mots). Voir le détail. | **Précisé** : chaque choix est noté en commentaire du plan. |
| 1216 | 15, 16b, 17, 19, 21d, 22b, 26b, 34, 34b, 36, 37b, 40b, 42 | Variantes des témoins (al-Dardīr, al-Kharashī, Mukhtaṣar seul). Voir le détail. | **Précisé** : notées en commentaire du plan. |

Détail du n° 1215 (le « ص » et le choix du plan) :
- **Plan corrigé d'après al-Dardīr :**
  - 02 « أَرْبَعَةُ » → « أَرْبَعَةَ » (al-Dardīr : « مَعْمُولُ مُسَافِرٍ ») ;
  - 07 « بِقَرْيَةٍ الْجُمُعَةُ » → « بِقَرْيَةِ الْجُمُعَةِ » ;
  - 08 « حِلَّتُهُ » → « حِلَّتَهُ » ;
  - 16 « عَادِلَ » → « عَادِلٌ » ;
  - 27 et 28 « كَانَ » → « كَأَنْ », et « نِيَّةٍ قَصَرَ » → « نِيَّةِ قَصْرٍ » ;
  - 36 « قَدِمَ » → « قَدَّمَ » : le commentaire d'al-Ḥaṭṭāb lui-même parle de réunion anticipée (« فَجَمَعَ جَمْعَ تَقْدِيمٍ »).
- **Leçon du « ص » gardée, variante notée :**
  - 11 « فَائِتَةٍ » (al-Dardīr « فَائِتَةً ») ;
  - 13 « مَحِلِّ » (« مَحَلِّ ») ;
  - 39 « صَلَّيَا وَلَاءً » (al-Kharashī « صُلِّيَا وِلَاءً ») ;
  - 40 « وَلَا يَتَنَفَّلُ » (al-Dardīr et al-Kharashī « وَلَا تَنَفُّلَ ») ;
  - 41 « فِي الْمَسْجِدِ » (al-Dardīr « بِمَسْجِدٍ », al-Kharashī « بِالْمَسْجِدِ »).

Détail du n° 1216 (témoins) :
- **22b :** al-Dardīr lit « بِصَلَاةٍ شَفَعَ وَلَمْ تُجْزِ حَضَرِيَّةٌ وَلَا سَفَرِيَّةٌ » : il ajoute une rakʿa et en fait une surérogatoire. Al-Kharashī lit « بِصَلَاةِ شَفْعٍ لَمْ تَجُزْ حَضَرِيَّةً وَلَا سَفَرِيَّةً ». Le plan suit al-Dardīr ; la fiche devra exposer les deux lectures.
- **26b :** le matn d'al-Dardīr ajoute « فِي الْإِتْمَامِ » ; le plan suit al-Kharashī et le Mukhtaṣar seul.
- **34 et 34b :** al-Dardīr « بَلَا » (lu « بِلَا ») et « الْجَدِّ » (lu « الْجِدِّ », avec al-Kharashī) ; al-Kharashī « قَصَرَ وَلَمْ يَجِدْ ».
- **36 :** al-Dardīr « وَإِنْ سَلِمَ » ; al-Kharashī et le Mukhtaṣar seul « سَلَّمَ ».
- **37b :** le matn d'al-Dardīr est incomplet (« لَا » est fondu dans le commentaire) ; le plan suit al-Kharashī, « لَا لِطِينٍ أَوْ ظُلْمَةٍ ».
- **40b :** al-Dardīr « يَجِدْهُمْ » ; le plan suit al-Kharashī, « يَجِدُهُمْ ».
- **15, 16b, 19 :** voyelles ou mots propres à al-Kharashī.
- **17, 21d, 29b, 42 :** fautes du Mukhtaṣar seul (« ينجظر رمقة », « أوه », « أفذادا », « مفرد »).

Total : 1 216 ; prochain n° = 1217. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : plan-p2.js v1.18 : OK.
- 73 identifiants sal-01-15 dans le plan, tous distincts.
- `controle_site.py`, partie « données » (tout le site, plan compris) : 1 252 fiches de règles (plus les synthèses), 1 697 termes, erreurs 0, anomalies 0. Pas de rendu de fiches : l'unité n'en contient pas.

## Verdict
Squelette du faṣl sal-01-15 en place (73 segments). Aucune fiche dans cette unité.

## Suite
Prochaine unité : 185 = fiches sal-01-15-01 à -06 (6 fiches : la sunna du raccourcissement, la distance et ses conditions). Sources : Mawāhib t. 2, p. 139–143 (Shamela 569/689–693) ; al-Dardīr / al-Dasūqī t. 1, p. 358–359 (Shamela 21604/357–358) ; al-Kharashī 91/410–411 ; al-Mawwāq 21611/643 et suivantes. Les fiches iront dans `sal-01-p37.js`.

## ÉTAT DU PROJET — 2026-12-19 (fin de l'unité 184)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : squelette (73 segments), fiches à faire
Données : plan-p2.js v1.18 (≈ 153 Ko) | manifeste.js v1.73 | glossaire-p3.js v1.97 | sal-01-p37.js v37.0 (≈ 36 Ko)
Quiz : A 1 292 | B 1 292 | C 1 292 | D 1 292 ; dernière réponse : B
Anomalies : 1 216 ; prochain n° = 1217 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 185 = sal-01-15-01 à -06 (6 fiches), Mawāhib t. 2, p. 139–143 ; al-Dardīr t. 1, p. 358–359
Textes attendus : aucun (lecture sur Shamela)
```
