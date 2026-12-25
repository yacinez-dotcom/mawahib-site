# Rapport de vérification — unité 265 (2026-12-25) : squelette du faṣl zak-01-02, la zakât des récoltes

**Unité :** squelette de zak-01-02 : 38 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 278–290 (Shamela 569, pages 828–840).
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 447–455 (Shamela 21604, pages 446–454).
**Témoins :** al-Kharashī (91/521–530) ; al-Mawwāq (21611/842–861) ; ʿUlaysh (21614/549–561) ; Mukhtaṣar seul (11355/77–78).

**Fichiers :**
- `data/plan-p3.js` v1.9 (≈ 117 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite265\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
- **Composition :** les 30 lemmes du « ص », en 28 numéros.
  - Réunis deux par deux : 03 (le ratl et ses dirhams), 04 (le dirham et ses grains d'orge). Séparés, ils donneraient des fiches sans règle propre.
  - Découpés en deux : 06 (06, 06b) et 28 (28, 28b).
  - 8 segments absents du « ص », pris dans le matn d'al-Dardīr : 05b, 14b, 14c, 22b, 23b, 24b, 24c, 27b.
- **Contenu :**
  - 01 à 05b : le minimum et les espèces concernées ;
  - 06 à 09 : la part à donner, selon l'arrosage ;
  - 10 à 15 : les espèces que l'on additionne ou non ;
  - 16 à 18 : ce que l'on compte dans la récolte ;
  - 19 à 22b : le moment où la zakât devient due ; héritage, vente, testament ;
  - 23 à 27b : l'estimation des dattes et du raisin sur l'arbre ;
  - 28, 28b : la qualité de ce que l'on donne.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 38 | Écarts |
|---|---|---|
| ʿUlaysh (matn seul) | 36 | 05b (n° 1571), 23 (n° 1578) |
| Mukhtaṣar seul | 35 | 03 (coupé par le changement de page), 17 (une lettre parasite), 23 (n° 1578) |
| Matn d'al-Dardīr (mots entre parenthèses) | 34 | 09 et 23 (un mot hors des parenthèses), 24b (n° 1580), 24c (« الْخَارِصُ » en plus) |
| al-Kharashī (« ص ») | 31 | 14b, 15, 22b, 23b, 24, 28, 28b : coupés, non cités ou variantes |
| al-Mawwāq | 28 | titres cités en morceaux |
| « ص » de Mawāhib | 23 | segments absents, ou complétés |

Chaque titre est présent en entier dans un texte au moins. Seul 23 suit une minorité de témoins ; voir le n° 1578. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr.

## Anomalies n° 1571 à 1582

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1571 | 05b | ʿUlaysh (21614/550) : « مُقَدَّرَ الْجَفَافِ مَا، وَإِنْ لَمْ يَجِفَّ ». | **Corrigé** d'après les autres textes : sans « مَا ». |
| 1572 | 09 | « ص » (569/832) : « وَإِنْ سَقَى بِهِمَا فَعَلَى حُكْمِهِمَا ». | **Corrigé** : « سُقِيَ … حُكْمَيْهِمَا ». |
| 1573 | 14b | Al-Dardīr (21604/449) : « أَوَّلُ لِثَالِثٍ ». | **Corrigé** d'après ʿUlaysh : « أَوَّلٌ ». |
| 1574 | 18 | « ص » (569/835) et ʿUlaysh : « أَكْلُ دَابَّةٍ », le fait de manger. | **Précisé** : « أُكُلَ », ce qui est mangé ; al-Dardīr le dit en toutes lettres, al-Kharashī l'écrit. Même règle. |
| 1575 | 19 | « ص » (569/835) : « أَوْ طِيبِ الثَّمَرِ ». | **Corrigé** d'après les autres textes : « وَطِيبِ ». |
| 1576 | 22 | « ص » (569/838) et al-Kharashī : « يُعْدَمَ ». | **Corrigé** d'après al-Dardīr : « يُعْدِمَ » ou « يَعْدَمَ », devenir pauvre. |
| 1577 | 22b | Al-Dardīr (21604/451) : « لَا الْمَسَاكِينُ ». | **Corrigé** d'après ʿUlaysh et al-Kharashī : « الْمَسَاكِينِ ». |
| 1578 | 23 | « ص » (569/838), ʿUlaysh et Mukhtaṣar seul : « الثَّمَرُ », les fruits. | **Précisé** : « التَّمْرُ », les dattes ; al-Dardīr dit « avec deux points », al-Kharashī l'écrit ; le raisin est nommé à part. |
| 1579 | 23b | Al-Kharashī (91/529) : « وَاخْتَلَفَ حَاجَةُ ». | **Corrigé** : « وَاخْتَلَفَتْ ». |
| 1580 | 24b | Al-Dardīr (21604/453) : « وَلَا سَقَطُهَا ». | **Corrigé** d'après les autres textes : « لَا سَقَطِهَا ». |
| 1581 | 25 | « ص » (569/839) et ʿUlaysh : « فَمِنْ كُلِّ جُزْءٍ », « de chaque part ». | **Corrigé** d'après al-Dardīr et al-Kharashī : « فَمِنْ كُلٍّ جُزْءٌ », « de chacun, une part ». |
| 1582 | 28b | « ص » (569/839) : « كَالثَّمَرِ ». | **Corrigé** d'après al-Dardīr, ʿUlaysh et le Mukhtaṣar : « كَالتَّمْرِ ». |

Total : 1 582 ; prochain n° = 1583. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **Portée :** 05 donne une liste fermée, vingt espèces chez al-Dardīr. Dire ce qu'il en est des autres récoltes, et les divergences (la figue).
- **03, 04 :** mesures anciennes. Aucun texte lu ne les convertit en kilogrammes : ne pas donner d'équivalence sans source, ou la signaler comme un calcul de notre part.
- **07 à 09 :** un dixième, un vingtième, et le cas mêlé ; seuil des deux tiers chez al-Dardīr.
- **14, 14b :** al-Dardīr rapporte l'avis d'Ibn ʿArafa et le dit plus fort dans un cas ; exemples chiffrés à recalculer.
- **19 :** al-Dardīr répond à ceux qui placent l'obligation au moment où le grain sèche.
- **20 :** al-Ḥaṭṭāb ajoute l'esclave affranchi et le converti : droit classique, à traiter au passé pour le premier.
- **27, 27b :** « mieux vaut » chez Khalīl ; la plupart y lisent une obligation (al-Dardīr). Donner les deux.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 38 identifiants, tous distincts, en ordre, numéros 01 à 28 sans trou.
- Site chargé dans un navigateur : 1 763 fiches, erreurs du socle 0, anomalies 0, erreurs JS 0 ; le premier et le dernier titre du faṣl sont présents dans le plan.
- Quiz inchangés : A 1 819 | B 1 819 | C 1 819 | D 1 819.

## Verdict
Faṣl zak-01-02 détaillé : 38 segments.

## Suite
Prochaine unité : 266 = fiches zak-01-02-01, -02, -03, -04, -05, -05b, -06, -06b (8 fiches : le minimum, les espèces, la forme de ce que l'on donne). Sources : Mawāhib t. 2, p. 278–281 (Shamela 569/828–831) ; al-Dardīr / al-Dasūqī t. 1, p. 447–449 (21604/446–448) ; al-Kharashī à partir de 91/521 ; al-Mawwāq à partir de 21611/842 ; ʿUlaysh à partir de 21614/549 ; at-Tawḍīḥ à partir de 14442/817. À la suite dans `zak-01-p3.js`. À 8 fiches par unité, le faṣl demande environ 5 unités.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 265)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 : plan ✓ (0 fiche sur 38)
Données : plan-p3.js v1.9 | manifeste.js v1.92 | glossaire-p3.js v2.62 | zak-01-p3.js v1.0
Quiz : A 1 819 | B 1 819 | C 1 819 | D 1 819 ; dernière réponse : B
Anomalies : 1 582 ; prochain n° = 1583 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 266 = zak-01-02-01 à -06b (8 fiches), Mawāhib t. 2, p. 278–281
Textes attendus : aucun (lecture sur Shamela)
```
