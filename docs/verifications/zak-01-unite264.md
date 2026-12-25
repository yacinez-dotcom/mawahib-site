# Rapport de vérification — unité 264 (2026-12-25) : le retour du collecteur, le fuyard, les nombres qui changent, les révoltés ; synthèse et audit de fin de faṣl

**Unité :** fiches zak-01-01-48, -49, -50, -50b, -51, -52, -53, -53b (8 fiches) et fiche de synthèse zak-01-01-syn (tableau des 69 règles, quiz de 8 questions), dans une nouvelle partie, `zak-01-p3.js`. **Le faṣl zak-01-01 (la zakât du bétail) est terminé.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 273–277 (Shamela 569, pages 823–827). Le segment 53b est absent du « ص ». Synthèse : les 69 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 445–447 (Shamela 21604, pages 444–446).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/518–521) ;
- al-Mawwāq (21611/836–839) ;
- ʿUlaysh (21614/545–549) ;
- at-Tawḍīḥ (14442/811–816) ;
- Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/471–474).

**Fichiers :**
- `data/lecons/zak/zak-01-p3.js` v1.0 (nouveau, ≈ 52 Ko) ;
- `data/lecons/zak/zak-01-p2.js` v1.4 (deux alertes complétées, voir l'audit ; figé) ;
- `data/manifeste.js` v1.92 (ajout de `zak-01-p3.js`) ;
- `data/glossaire-p3.js` v2.62 (1 terme : « هَارِب ») ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite264\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 69 segments, 69 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Termes des trois parties identiques au glossaire (0 écart).
- **Anomalies du faṣl** : n° 1509 (fiche 42) et n° 1510 (fiche 44), relevées à l'unité 255, n'étaient pas signalées dans les fiches : ajoutées. N° 1512 (20c et 21, simple différence d'ordre, même sens) reste dans le rapport de l'unité 255 seulement.
- **Alertes en attente** : les 8 restent ouvertes ; aucune n'est bloquante. Elles viennent d'autres fuṣūl et demandent d'autres ouvrages ; pas de nouvelle recherche cette fois.
- **Statuts du faṣl** : `wajib` 64, `mubah` 2, `haram` 2, `fard` 1.

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés par empreintes dans les pages lues. 60 trouvés ; le dernier, « إنَّمَا أَفَدْتهَا مُنْذُ سَنَةٍ » (49), est une lecture proposée, signalée en alerte. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 53 : l'exemple et une question partaient de trente-neuf bêtes. Or un troupeau trop petit au passage du collecteur relève de la fiche 46. Ils partent maintenant de cent vingt et de deux cents bêtes.
   - 51 : une remarque sur le calcul de l'exemple était fausse ; corrigée.
   - 50 : la page d'at-Tawḍīḥ (815, non 816).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; 53 : al-Dardīr emploie le mot même.
   - **Mashhūr** : 48 (compter sur ce que l'on trouve) ; 50b (à chaque année son nombre) ; 52 (rien n'est dû si tout périt après le comptage).
   - **Rājiḥ** : 51 (« وَهُوَ الْأَرْجَحُ ») ; 53 (« وَالرَّاجِحُ مِنْهُمَا الْعَمَلُ بِمَا وَجَدَ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 49 (sa lecture du matn) ; 52 (troupeau compté en partie).
   - **Hukm** : `wajib` pour les huit.
4. **Divergences notables** :
   - 50 : le fuyard repenti est-il cru ; retire-t-on ce qui a été pris, pour l'année où on le retrouve ;
   - 50b : quatre moutons (al-Dardīr) ou trois (ʿUlaysh) pour quatre cents ;
   - 52 : bêtes égorgées sans vouloir fuir ;
   - 53b : de quels révoltés parle Khalīl.
5. **Calculs** relus : 42 moutons, 4 ans : 3 ; 43 moutons, 4 ans : 4 ; 47 chameaux, 5 ans : 2 chamelles de trois ans et 3 de deux ans ; 300 moutons, 4 ans : 12 ; 209 moutons : 3, 3, 3 puis 2 ; 130 puis 128 : 2 et 2 ; 121 : 2 ; 400 : 4.
6. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalies n° 1563 à 1570

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1563 | 49 | Mawāhib (569/825) : « إنَّمَا أَخَذْتهَا مِنِّي مُنْذُ سَنَةٍ ». | **Précisé** : « إنَّمَا أَفَدْتهَا », lecture proposée, d'après une phrase voisine de la Mudawwana (569/820). |
| 1564 | 50 | Al-Kharashī (91/519) : « ابْنُ الرِّفْعَةِ ». | **Corrigé** d'après Mawāhib : « ابْنُ عَرَفَةَ ». |
| 1565 | 50 | At-Tawḍīḥ (14442/815) : « أو يأخذ أولاً عن العام الأول ». | **Précisé** : « الأخير », lecture proposée, d'après l'exemple qui suit. |
| 1566 | 50b | Al-Kharashī (91/520) : « أَهْلِ الْآفَاقِ ». | **Corrigé** d'après al-Dasūqī et ʿUlaysh : « أَهْلِ الْمَذْهَبِ ». |
| 1567 | 50b | ʿUlaysh (21614/547) : trois moutons pour quatre cents. | **Précisé** : il retire les bêtes déjà prises, mais ne le fait pas pour la deuxième année ; la fiche suit al-Dardīr. |
| 1568 | 51 | Mawāhib (569/826) : « فَرَّ فِي عَامٍ ». | **Corrigé** d'après Ibn ʿArafa et ʿUlaysh : « عَامَ فَرَّ ». |
| 1569 | 52 | Mawāhib (569/827) : « شَرْطُهَا الْمَعْدُودُ بِنَقْصٍ، وَإِنَّمَا ». | **Corrigé** d'après Ibn ʿArafa (16968/471) : « شَطْرُهَا الْمَعْدُودُ بِنَقْصٍ أَوْ نَمَاءٍ ». |
| 1570 | 53b | Al-Dardīr (21604/446) : « وَأَخَذَ الْخَوَارِجُ ». | **Corrigé** d'après ʿUlaysh : « وَأُخِذَ ». |

Total : 1 570 ; prochain n° = 1571. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p2.js, zak-01-p3.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et fiches de la zakât) : 1 987 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 819 | B 1 819 | C 1 819 | D 1 819.
  - Unité 264 (40 questions, synthèse comprise) : 10 par position ; première réponse : C (la dernière de l'unité 263 était D) ; dernière réponse : B ; aucune position répétée.
- `controle_site.py` : données de tout le site : 1 763 fiches, erreurs 0, anomalies 0 ; rendu des 69 fiches de la zakât et de la synthèse : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran. La nouvelle partie est bien chargée par le manifeste.

## Verdict
8 fiches `verifie`, synthèse faite. Faṣl zak-01-01 terminé.

## Suite
Prochaine unité : 265 = squelette du faṣl zak-01-02 (la zakât des récoltes et des fruits). Source : Mawāhib t. 2, p. 278–290 (Shamela 569/828–840), 30 lemmes du « ص » ; al-Dardīr t. 1, p. 447–455 (21604/446–454) ; premier segment : « وَفِي خَمْسَةِ أَوْسُقٍ فَأَكْثَرَ ». Puis unité 266 : premières fiches, dans une nouvelle partie `zak-01-p4.js` ou à la suite de `zak-01-p3.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 264)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ (69 fiches et synthèse) | zak-01-02 : squelette à faire
Données : plan-p3.js v1.8 | manifeste.js v1.92 | glossaire-p3.js v2.62 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.4 (figé) | zak-01-p3.js v1.0
Quiz : A 1 819 | B 1 819 | C 1 819 | D 1 819 ; dernière réponse : B
Anomalies : 1 570 ; prochain n° = 1571 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 265 = squelette de zak-01-02 (récoltes et fruits), Mawāhib t. 2, p. 278–290
Textes attendus : aucun (lecture sur Shamela)
```
