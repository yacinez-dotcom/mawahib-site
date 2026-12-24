# Rapport de vérification — unité 250 (2026-12-24) : fin des actes déconseillés, la tombe, début du martyr

**Unité :** fiches sal-01-21-85, -86, -86b, -86c, -87, -88, -89, -90 (8 fiches), dans une nouvelle partie, `sal-01-p51.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 240–249 (Shamela 569, pages 790–799). Les segments 86b et 86c sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 424–426 (Shamela 21604, pages 423–425).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/492–494) ;
- al-Mawwāq (21611/782, 787, 791–795) ;
- ʿUlaysh (21614/504–508) ;
- at-Tawḍīḥ (14442/642–645, 664).

**Fichiers :**
- `data/lecons/sal/sal-01-p51.js` v51.0 (nouveau, ≈ 48 Ko) ;
- `data/manifeste.js` v1.88 ;
- `data/glossaire-p3.js` v2.49 (8 termes : « مَأْتَم », « مُبَاهَاة », « نَعْي », « تَحْوِيز », « تَطْيِين », « نَقْش », « شَهِيد », « مُعْتَرَك ») ;
- inchangés : plan-p3.js v1.6, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite250\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 63 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 62 sont trouvés, dans le livre annoncé ; le dernier, « لِمَنْ مَرَّتْ بِهِ » (87), est une lecture proposée, signalée en alerte (n° 1463).
2. **Attributions** : corrections à la relecture :
   - 86b : le témoignage d'Abū Hurayra et de ʿĀʾisha est rapporté à ʿUlaysh, qui le cite ;
   - 87 : la parole d'Ibn Ḥabīb est rapportée à ʿUlaysh ;
   - 88 : « personne dans l'école ne le permet » remplacé par ce que dit al-Ḥaṭṭāb (il ne connaît aucun malikite qui le permette) ; le muret bas dans un cimetière commun est présenté comme son choix, non comme un accord ;
   - 90 : pour le voleur de butin, al-Ḥaṭṭāb dit « pas la récompense entière », non « aucune ».
3. **Écarts examinés, non comptés comme anomalies** : « لِلتَّفَاؤُلِ » (al-Kharashī, 86b), au sens large de « présage » ; « دَرَسَتْ » (90), « fouler », à côté de « دَاسَتْ ».
4. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 90, combat en pays musulman (at-Tawḍīḥ).
   - **Rājiḥ** : 90, ceux que l'ennemi tue chez eux : avis d'Ibn Wahb, « هُوَ الْمُعْتَمَدُ » (al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 87 (défense du mot de Khalīl) ; 88 (muret bas permis dans un cimetière commun).
   - **Hukm** : `makruh` pour 85 à 88 ; `mubah` pour 89 ; `haram` pour 90 (laver le martyr du combat, al-Dardīr).
5. **Divergences notables** :
   - 86b : la soie sous une femme (al-Dardīr ; Ibn Ḥabīb).
   - 87 : se lever : déconseillé, permis ou méritoire.
   - 88 : grande construction sur son propre terrain, sans vanité : trois avis.
   - 89 : l'inscription : déconseillée ou tolérée.
   - 90 : tué par erreur par un musulman : al-Dasūqī, d'après al-Bannānī, corrige al-Dardīr.
6. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule. 90 est présentée comme une règle du droit classique sur les rites funéraires ; elle ne dit pas qui est martyr aujourd'hui.

## Anomalies n° 1463 à 1468

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1463 | 87 | Mawāhib (569/791) : « لِمَنْ مَاتَ بِهِ ». | **Corrigé** d'après le sens et al-Dardīr : « لِمَنْ مَرَّتْ بِهِ » ; lecture proposée. |
| 1464 | 87 | Mawāhib (569/791) : « فَأَمَّا نَهْيُ ». | **Corrigé** d'après ʿUlaysh : « فَلَمَّا نُهِيَ ». |
| 1465 | 88 | Mawāhib (569/793) : « وَاخْتَارَ الْكَرَاهَةَ ». | **Corrigé** d'après at-Tawḍīḥ : « وَأَخَذَ ». |
| 1466 | 88 | ʿUlaysh (21614/506) : « الَّذِي يُقْصَدُ بِهِ الْعَلَامَةُ ». | **Corrigé** : négation perdue, d'après Mawāhib et at-Tawḍīḥ. |
| 1467 | 89 | Mawāhib (569/792) : « قَوْلِ مُحَمَّدٍ ». | **Corrigé** d'après al-Mawwāq et ʿUlaysh : « عُمَرَ ». |
| 1468 | 90 | ʿUlaysh (21614/507) : « مُقَاصَفَةً ». | **Corrigé** d'après al-Mawwāq : « مُغَافَصَةً ». |

Total : 1 468 ; prochain n° = 1469. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p51.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et nouvelle partie) : 1 917 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 717 | B 1 717 | C 1 717 | D 1 717.
  - Unité 250 (32 questions) : 8 par position ; première réponse : C ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 665 fiches, erreurs 0, anomalies 0 ; rendu des 136 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 251 = sal-01-21-91, -91b, -92, -92b, -92c, -92d, -92e, -92f (8 fiches : fin du martyr, corps incomplet, enfant né sans crier), à la suite dans `sal-01-p51.js`. Sources : Mawāhib t. 2, à partir de la p. 249 (Shamela 569/799) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 426 (Shamela 21604/425) ; al-Kharashī à partir de 91/494 ; al-Mawwāq à partir de 21611/795 ; ʿUlaysh à partir de 21614/508 ; at-Tawḍīḥ 14442/645 et suite.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), option (b) proposée le 2026-12-24.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 250)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 90 ✓ (136 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.88 | glossaire-p3.js v2.49 | sal-01-p51.js v51.0
Quiz : A 1 717 | B 1 717 | C 1 717 | D 1 717 ; dernière réponse : A
Anomalies : 1 468 ; prochain n° = 1469 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 251 = sal-01-21-91 à -92f (8 fiches), Mawāhib t. 2, à partir de la p. 249, dans sal-01-p51.js
Textes attendus : aucun (lecture sur Shamela)
```
