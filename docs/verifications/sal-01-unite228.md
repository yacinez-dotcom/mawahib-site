# Rapport de vérification — unité 228 (2026-12-24) : squelette du faṣl sal-01-20 (la prière pour la pluie)

**Unité :** squelette du faṣl sal-01-20 (« فَصْلٌ سُنَّ الِاسْتِسْقَاءُ … ») : 18 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 205–207 (Shamela 569, pages 755–757).
**Croisement :** al-Sharḥ al-kabīr (matn), t. 1, p. 405–407 (Shamela 21604, pages 404–406).
**Témoins :** al-Kharashī (91/463–466) ; al-Mawwāq (21611/740–745) ; ʿUlaysh (21614/463–466) ; Mukhtaṣar seul (11355/70).

**Fichiers :**
- `data/plan-p3.js` v1.3 (faṣl sal-01-20, ≈ 33 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite228\` sur le PC. Rapports des unités 221 à 228 non enregistrés dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont précisées et ne s'y ajoutent pas.

## Squelette
- **Composition :**
  - 11 lemmes du « ص » de Mawāhib, le nombre que donnait déjà `data/plan.js` ;
  - 7 segments absents du « ص », pris dans le matn d'al-Dardīr : 04b, 04c, 09b, 09c, 09d, 10b et 11b.
- **Début et fin :** de Mawāhib 569/755 et al-Dardīr 21604/404 jusqu'au faṣl du lavage du défunt, « فَصْلٌ فِي وُجُوبِ غُسْلِ الْمَيِّتِ » (sal-01-21 ; Mawāhib 569/757, al-Dardīr 21604/406), exclu.
- **Contenu :**
  - 01 à 02 : statut, causes, forme, répétition ;
  - 03 à 05 : la sortie, et qui sort ;
  - 06 à 09b : sermon, invocation, vêtement retourné ;
  - 09c à 10b : ce qui est recommandé avant et pendant ;
  - 11 à 11b : surérogatoires, prière pour les autres.
- **Lemmes complétés (3) :** 04, 07 et 08 ; le commentaire du plan l'indique.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles, dans les textes :

| Texte | Trouvés | Écarts |
|---|---|---|
| « ص » de Mawāhib | 8 des 11 | 04, 07, 08 : complétés |
| Matn d'al-Dardīr | 2 sur 18 | les 16 autres : le commentaire est mêlé au matn ; relus un à un |
| al-Kharashī | 13 sur 18 | 01, 06, 07 : cités en morceaux ; 09d, 11b : variantes |
| al-Mawwāq | 11 sur 18 | 01, 03, 05, 07, 10b : cités en morceaux ; 09b : non cité ; 11b : variante |
| ʿUlaysh | 18 sur 18 | aucun |
| Mukhtaṣar seul | 18 sur 18 | aucun |

La recherche ignore les voyelles ; les écarts de voyelles ont été relevés à la lecture (tableau suivant).

## Anomalies n° 1342 et 1343

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1342 | 02, 07 | Mawāhib commente « وَكَرَّرَ إنْ تَأَخَّرَ » après « وَخَرَجُوا ضُحًى مُشَاةً », et « وَبَدَّلَ التَّكْبِيرَ » après « بِلَا تَنْكِيسٍ ». | **Précisé** : le plan suit l'ordre du matn, identique chez al-Dardīr, al-Kharashī, al-Mawwāq, ʿUlaysh et dans le Mukhtaṣar seul. |
| 1343 | 02, 04b, 09d, 11b | Variantes : « وَكُرِّرَ » ; « وَصَبِيَّةٌ » chez al-Dardīr ; « ثَلَاثَةٍ قَبْلَهُ » et « لِمُحْتَاجٍ » sans « بِمَحَلِّهِ » chez al-Kharashī ; « وَقَالَ فِيهِ نَظَرٌ » chez al-Mawwāq. | **Précisé** : chaque choix est noté en commentaire du plan. |

Total : 1 343 ; prochain n° = 1344. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** al-Lakhmī distingue quatre cas ; al-Ḥaṭṭāb limite la sunna aux deux premiers. Troisième cas (avoir assez, vouloir davantage) : permis (al-Lakhmī), ou invocation seulement (Ibn Rushd). Pluie excessive : invoquer Dieu, sans prière particulière.
- **02 :** la Mudawwana dit seulement « permis » ; al-Dardīr dit « sunna ». À La Mecque, al-Ḥaṭṭāb juge clair que l'on prie à la Mosquée sacrée.
- **03 :** le matin seulement, ou jusqu'à midi ? Al-Bājī et Ibn Ḥabīb. Takbīr en chemin : l'avis répandu, selon Ibn Bashīr, contredit deux transmissions.
- **04c :** les cas discutés sont distingués par al-Jazūlī (par al-Kharashī).
- **05 :** al-Dardīr : les empêcher est déconseillé ; les faire sortir un autre jour aussi. Ashhab l'interdit. Traiter au passé, comme une règle du droit classique, sans en tirer une conduite actuelle.
- **07, 08 :** ordre : al-Dardīr et al-Kharashī placent le retournement du vêtement **avant** l'invocation, contre l'apparence du texte de Khalīl.
- **10b :** le muʿtamad **contredit** Khalīl : l'imam commande le jeûne et l'aumône (al-Dardīr). Pour le jeûne, al-Kharashī suit Khalīl.
- **11b :** al-Māzirī conteste ; al-Dardīr : déconseillé, seule l'invocation est demandée.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 18 identifiants, tous distincts ; les 18 s'affichent dans le plan du site ; erreurs JS 0.
- Quiz inchangés.

## Verdict
Squelette du faṣl sal-01-20 en place (18 segments).

## Suite
Prochaine unité : 229 = fiches sal-01-20-01, -02, -03, -04, -04b, -04c, -05 et -06 (8 fiches). Sources : Mawāhib t. 2, p. 205–207 (Shamela 569/755–757) ; al-Dardīr / al-Dasūqī t. 1, p. 405–406 (Shamela 21604/404–405) ; al-Kharashī 91/463–465 ; al-Mawwāq 21611/740–743 ; ʿUlaysh 21614/463–464 ; at-Tawḍīḥ à partir de 14442/592. À la suite dans `sal-01-p46.js` (≈ 54 Ko). Puis unité 230 : -07 à -10b (8 fiches) ; unité 231 : -11, -11b, synthèse et audit.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 228)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -19 ✓ | sal-01-20 : squelette (18 segments), fiches à faire
Données : plan-p3.js v1.3 | manifeste.js v1.83 | glossaire-p3.js v2.30 | sal-01-p46.js v46.1 (≈ 54 Ko)
Quiz : A 1 561 | B 1 561 | C 1 561 | D 1 561 ; dernière réponse : C
Anomalies : 1 343 ; prochain n° = 1344 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 229 = sal-01-20-01 à -06 (8 fiches), Mawāhib t. 2, p. 205–207 ; al-Dardīr t. 1, p. 405–406
Textes attendus : aucun (lecture sur Shamela)
```
