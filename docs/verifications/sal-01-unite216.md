# Rapport de vérification — unité 216 (2026-12-24) : squelette du faṣl sal-01-18 (la prière des deux fêtes)

**Unité :** squelette du faṣl sal-01-18 (« فَصْلٌ سُنَّ لِعِيدٍ رَكْعَتَانِ … ») : 46 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 189–199 (Shamela 569, pages 739–749).
**Croisement :** al-Sharḥ al-kabīr (matn), t. 1, p. 396–401 (Shamela 21604, pages 395–400).
**Témoins :** al-Kharashī (91/452–459) ; al-Mawwāq (21611/716–730) ; ʿUlaysh (21614/447–457) ; Mukhtaṣar seul (11355/67–68).

**Fichiers :**
- `data/plan-p3.js` v1.1 (faṣl sal-01-18, ≈ 22 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite216\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont précisées et ne s'y ajoutent pas.

## Squelette
- **Composition :**
  - 30 lemmes du « ص » de Mawāhib, le nombre que donnait déjà `data/plan.js` ;
  - 16 segments absents du « ص », pris dans le matn d'al-Dardīr (suffixes b, c… du lemme qui les précède).
- **Début et fin :** de Mawāhib 569/739 et al-Dardīr 21604/395 jusqu'à « فَصْلٌ سُنَّ وَإِنْ لِعَمُودِيٍّ » (sal-01-19, l'éclipse ; Mawāhib 569/749, al-Dardīr 21604/400), exclu.
- **Contenu :**
  - 01 à 03 : statut, personnes concernées, temps, absence d'annonce ;
  - 04 à 06b : les takbīr de la prière ;
  - 07 à 12b : takbīr oubliés, retardataire ;
  - 13 à 20 : la nuit, le lavage, la tenue, le repas, la sortie ;
  - 21 à 22b : le takbīr en chemin ;
  - 22c à 23c : le lieu, le sacrifice de l'imam, la récitation ;
  - 23d à 25b : les deux sermons ;
  - 26 : ceux qui n'y sont pas tenus ou l'ont manquée ;
  - 27 à 29 : le takbīr après les prières ;
  - 30 : les surérogatoires.
- **Lemmes complétés (3) :** 06, 23 et 29. Le « ص » n'en cite qu'une partie ; le commentaire du plan l'indique.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles, dans les textes :

| Texte | Trouvés | Écarts |
|---|---|---|
| « ص » de Mawāhib | 26 des 30 | 06, 23 et 29 (complétés) ; 30 : variante, et lemme à cheval sur deux pages |
| Matn d'al-Dardīr | 31 sur 46 | les 15 autres : « و » séparé du mot par les parenthèses ; relus un à un |
| al-Kharashī | 42 sur 46 | 06, 06b, 15 : variantes ; 23c : coupé par des parenthèses |
| al-Mawwāq | 41 sur 46 | 06, 06b, 28b, 30 : variantes ; 23c : coupé |
| ʿUlaysh | 37 sur 46 | les 9 autres : mots collés en fin de ligne ; relus |
| Mukhtaṣar seul | 43 sur 46 | 21 : « فقه », faute ; 22b : variante ; 27c : à cheval sur deux pages |

La recherche ignore les voyelles ; les écarts de voyelles ont été relevés à la lecture (tableau suivant).

## Anomalies n° 1305 et 1306

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1305 | 03, 06, 27, 30 | Le « ص » de Mawāhib diffère d'al-Dardīr (voyelles, ou « أَوْ » pour « وَ »). | **Précisé** : chaque choix est noté en commentaire du plan. |
| 1306 | 05, 06b, 15, 21, 21b, 22, 22b, 24c, 27b, 27c, 28b, 30 | Variantes ou fautes des témoins. | **Précisé** : notées en commentaire du plan. |

Total : 1 306 ; prochain n° = 1307. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** sunna pour chacun selon l'avis répandu ; d'autres la disent obligation collective. Al-Ḥaṭṭāb défend Ibn ʿAbd al-Salām contre Ibn ʿArafa sur ce point.
- **02 :** elle n'est pas prescrite au pèlerin, ni aux gens de Minā (al-Dardīr) ; al-Ḥaṭṭāb y consacre une longue remarque.
- **05 :** derrière un imam ḥanafite qui dit ces takbīr plus tard, al-Ḥaṭṭāb fait attendre le fidèle ; al-Dardīr le contredit en le nommant (« خِلَافًا لِلْحَطَّابِ »).
- **15 :** al-Dardīr y voit une recommandation distincte du lavage lui-même ; al-Kharashī lit une seule phrase.
- **21b :** l'avis « jugé correct » vient d'une version du Mabsūṭ rapportée de Mālik (al-Ḥaṭṭāb).
- **24c :** Khalīl range cela parmi les recommandations ; al-Dardīr : « وَالرَّاجِحُ سُنِّيَّةُ الْبَعْدِيَّةِ » (sunna).
- **28 :** la limite du « peu après » : al-Ḥaṭṭāb retient celle de Sanad, la même que pour reprendre une prière interrompue.
- **29 :** la formule courte est la meilleure pour al-Dardīr (« وَالْأَوَّلُ أَحْسَنُ »).

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 46 identifiants, tous distincts ; les 46 s'affichent dans le plan du site.
- Données de tout le site : 1 448 fiches de règles, 1 829 termes, erreurs 0, erreurs JS 0, aucune anomalie sur sal-01-18.
- Quiz inchangés.

## Verdict
Squelette du faṣl sal-01-18 en place (46 segments).

## Suite
Prochaine unité : 217 = fiches sal-01-18-01, -02, -02b, -03, -04, -05, -06 et -06b (8 fiches). Sources : Mawāhib t. 2, p. 189–192 (Shamela 569/739–742) ; al-Dardīr / al-Dasūqī t. 1, p. 396–397 (Shamela 21604/395–396) ; al-Kharashī 91/452–454 ; al-Mawwāq 21611/716–719 ; ʿUlaysh 21614/447–450. À la suite dans `sal-01-p44.js` (≈ 36 Ko).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 216)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ | sal-01-18 : squelette (46 segments), fiches à faire
Données : plan-p3.js v1.1 | manifeste.js v1.81 | glossaire-p3.js v2.24 | sal-01-p44.js v44.0 (≈ 36 Ko)
Quiz : A 1 494 | B 1 494 | C 1 494 | D 1 494 ; dernière réponse : C
Anomalies : 1 306 ; prochain n° = 1307 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 217 = sal-01-18-01 à -06b (8 fiches), Mawāhib t. 2, p. 189–192 ; al-Dardīr t. 1, p. 396–397
Textes attendus : aucun (lecture sur Shamela)
```
