# Rapport de vérification — unité 254 (2026-12-24) : mort en mer, pleurs, parents non musulmans, mérite de la prière des morts, synthèse et audit de fin de faṣl

**Unité :** fiches sal-01-21-98h, -98i, -98j, -98k, -99 (5 fiches) et fiche de synthèse sal-01-21-syn (tableau des 165 règles, quiz de 8 questions), à la suite dans `sal-01-p52.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 254–255 (Shamela 569, pages 804–805), pour la fiche 99. Les quatre autres segments (98h à 98k) sont absents du « ص » : ils reposent sur al-Dardīr et les témoins. Synthèse : les 165 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 429–430 (Shamela 21604, pages 428–429).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/500–501) ;
- al-Mawwāq (21611/805–807) ;
- ʿUlaysh (21614/522–524) ;
- at-Tawḍīḥ (14442/622–623, 626–628, 658, 668).

**Fichiers :**
- `data/lecons/sal/sal-01-p52.js` v52.1 (≈ 91 Ko) ;
- `data/glossaire-p3.js` v2.53 (3 termes : « تَجْهِيز », « مُوَارَاة », « شُهُودُ الْجِنَازَةِ ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.89, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite254\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 165 segments, 165 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Chaque question a 4 choix différents.
- **Anomalies du faṣl (n° 1358 à 1503)** : toutes sont signalées dans la fiche concernée, sauf huit (n° 1358 à 1364 et 1378), traitées dans les rapports des unités où elles ont été relevées.
- **Alertes en attente** : les 8 restent ouvertes ; aucune n'est bloquante. Elles viennent d'autres fuṣūl et demandent d'autres ouvrages ; pas de nouvelle recherche cette fois.
- **Statuts du faṣl** : `mandub` 65, `wajib` 30, `makruh` 26, `mubah` 22, `fard` 12, `haram` 10.
- **Fiches de l'unité 253 complétées** : at-Tawḍīḥ (14442/622–623) traite ces questions au début du chapitre, passage qui n'avait pas été lu.
  - 98e : ne pas ouvrir est l'avis **mashhūr** ; ajout de la lecture de ʿAbd al-Wahhāb.
  - 98d : anomalie n° 1503 et référence. 98f : référence.

## Contrôles
1. **Traçabilité** : 43 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages ; tous sont trouvés, dans le livre annoncé.
2. **Attributions** : 98i, l'explication par la peine est donnée à ʿIyāḍ (al-Mawwāq, al-Dasūqī), non à al-Māzarī (ʿUlaysh).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les cinq fiches.
   - **Rājiḥ** : 99, la distinction de Mālik (Ibn Rushd, « هُوَ عَيْنُ الْفِقْهِ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces pages.
   - **Hukm** : `wajib` (98h, 98i), `haram` (98j, 98k), `mandub` (99). En 98i, il vise le devoir d'interdire les lamentations aux siens ; une alerte le dit.
4. **Divergences notables** :
   - 98h : alourdir le corps : non (retenu), ou oui (Saḥnūn).
   - 98i : le sens du hadith : une punition, ou la peine d'entendre les siens.
   - 98k : suivre le convoi d'un parent non musulman : non (Mālik), ou oui (Ibn Ḥabīb).
   - 99 : funérailles ou prière surérogatoire : trois avis anciens.
5. **Langue** : titres et matn repris du plan par script (5 sur 5). Termes identiques au glossaire.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.
7. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalies n° 1495 à 1503

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1495 | 98h | ʿUlaysh (21614/523) : « وَالْأَوْجَبُ تَأْخِيرُهُ ». | **Corrigé** d'après al-Dardīr : « وَإِلَّا وَجَبَ ». |
| 1496 | 98i | L'explication par la peine : al-Māzarī (ʿUlaysh) ou ʿIyāḍ (al-Mawwāq). | **Précisé** : ʿIyāḍ, d'après al-Mawwāq et al-Dasūqī. |
| 1497 | 98i | ʿUlaysh (21614/523) : « فِي حَدِيثٍ قَبْلَهُ ». | **Précisé** : mot peut-être altéré, absent des autres témoins ; non utilisé. |
| 1498 | 98k | Al-Kharashī (91/500) : « لِجِهَةٍ مَخْصُوصَةٍ ». | **Corrigé** d'après al-Dardīr et ʿUlaysh : aucune direction. |
| 1499 | 98k | ʿUlaysh (21614/523) : « لِلتَّعَبُّدِ عَلَى أَنَّهُ لِلنَّظَافَةِ ». | **Corrigé** d'après al-Dasūqī : « وَإِلَّا جَازَ ». |
| 1500 | 99 | ʿUlaysh (21614/524) : « حُسَيْنُ بْنُ عَلِيِّ ». | **Corrigé** d'après Mawāhib et al-Mawwāq : « عَلِيُّ بْنُ الْحُسَيْنِ ». |
| 1501 | 99 | ʿUlaysh (21614/524) : « لِزَيْدٍ بِهِ ». | **Corrigé** d'après Mawāhib : « يَزِيدُ بِهِ ». |
| 1502 | 99 | Mawāhib (569/805) : « قَالَ مَالِكٌ: يَتَعَيَّنُ ». | **Corrigé** d'après ʿUlaysh : « لِمَا يَتَعَيَّنُ ». |
| 1503 | 98d | At-Tawḍīḥ (14442/623) : « والميت لا يملك ذلك » ; al-Mawwāq : « لَا يَأْلَمُهُ ». | **Précisé** : sans effet sur la règle. |

Total : 1 503 ; prochain n° = 1504. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p52.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et parties 51 et 52) : 1 937 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 748 | B 1 748 | C 1 748 | D 1 748.
  - Unité 254 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 253 était B) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 694 fiches, erreurs 0, anomalies 0 ; rendu des 16 dernières fiches et de la synthèse : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
5 fiches `verifie`. Faṣl sal-01-21 terminé : 165 fiches et la synthèse. **Kitāb al-Ṣalāt terminé** (21 fuṣūl).

## Suite
Deux voies, au choix de l'utilisateur :
1. étape 2 du site (chargement par kitāb, `etape2-chargement-par-kitab.md`), qui touche le contrat, B0, B2, B6 et B7 et demande son accord ;
2. unité 255 = squelette du Kitāb al-Zakāt (préfixe `zak`). Sources : Mawāhib t. 2, à partir de la p. 255 (Shamela 569/805) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 430 (Shamela 21604/429) ; al-Kharashī à partir de 91/501 ; al-Mawwāq à partir de 21611/808 ; ʿUlaysh à partir de 21614/525 ; at-Tawḍīḥ à partir de 14442/670.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 254)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ (Kitāb al-Ṣalāt terminé)
Données : plan-p3.js v1.6 | manifeste.js v1.89 | glossaire-p3.js v2.53 | sal-01-p52.js v52.1
Quiz : A 1 748 | B 1 748 | C 1 748 | D 1 748 ; dernière réponse : C
Anomalies : 1 503 ; prochain n° = 1504 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : étape 2 du site (accord attendu), ou 255 = squelette du Kitāb al-Zakāt, Mawāhib t. 2, à partir de la p. 255
Textes attendus : aucun (lecture sur Shamela)
```
