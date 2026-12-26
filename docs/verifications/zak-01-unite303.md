# Rapport de vérification — unité 303 (2026-12-26) : le voyageur, reprendre la zakât, répartir, confier à un autre

**Unité :** fiches zak-01-07-18, -18b, -18c, -19, -19b, -20, -21, -21b (8 fiches), à la suite dans `zak-01-p10.js`. Les huit catégories sont maintenant traitées.
**Source :** Mawāhib al-Jalīl, t. 2, p. 351–354 (Shamela 569, pages 901–904). Les segments 18b, 18c, 19b et 21b sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 497–499 (Shamela 21604, pages 496–498).
**Témoins :** al-Kharashī et al-ʿAdawī (91/573–575) ; al-Mawwāq (21611/941–945) ; ʿUlaysh (21614/613–615).

**Fichiers :**
- `data/lecons/zak/zak-01-p10.js` v1.2 (≈ 124 Ko) ;
- `data/glossaire-p3.js` v2.92 (2 termes : ابْنُ السَّبِيلِ، إِيثَار) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite303\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 50 fragments arabes : 49 cherchés par empreintes dans les pages lues, tous trouvés ; 1 ajouté ensuite (21b, Muṭarrif), vérifié dans le texte (21611/944). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 21 : une première rédaction disait qu'al-Mawwāq ne commentait pas ce passage ; il le fait à la page 944, qui n'avait pas été lue. Référence corrigée, et une remarque ajoutée (remettre la zakât à l'autorité juste).
   - 21b : complétée d'après la même page : Mālik n'aime pas que l'on serve soi-même ses proches ; Muṭarrif l'a vu le faire ; selon al-Wāqidī, il le dit même meilleur, et al-Lakhmī préfère cet avis.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 18 (al-Kharashī).
   - **Rājiḥ** : 19b (choix d'al-Lakhmī, retenu par al-Dardīr) ; 21b (« وَهَذَا أَحْسَنُ », al-Lakhmī, pour celui qui donne lui-même).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 20, 21.
   - **Hukm** : `wajib` 3 (18b, 19, 19b), `mubah` 2 (18, 18c), `mandub` 2 (20, 21), `makruh` 1 (21b).
4. **Divergences notables** :
   - 18 : celui qui voyage pour un péché et risque la mort ;
   - 18b : Mālik et Ibn al-Qāsim sur l'emprunt ;
   - 20 : servir toutes les catégories (Ashhab, Ibn ʿAbd as-Salām) ;
   - 21 : montrer ou cacher ;
   - 21b : donner soi-même à ses proches.
5. **Calculs** relus : 200 + 200 + 500 = 900 ; 10 × 100 = 1 000.

## Anomalies n° 1790 à 1793

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1790 | 19b | Mawāhib (569/902) : « وَفِي الْغَازِي … دَيْنَهُ ». | **Corrigé** d'après al-Mawwāq : « وَفِي الْغَارِمِ ». |
| 1791 | 20 | Al-Kharashī (91/574) : « وَاسْتَحَبَّ أَصْبَغُ ». | **Corrigé** d'après Mawāhib (adh-Dhakhīra) : Ashhab. |
| 1792 | 20 | Mawāhib (569/902) : « وَالْمَسَاكِينِ مِنْ الْعِتْقِ ». | **Corrigé** d'après al-Mawwāq : « عَلَى الْعِتْقِ ». |
| 1793 | 21 | Al-Kharashī (91/574) : « الْإِظْهَارُ فِي الْفَضَائِلِ ». | **Corrigé** d'après Mawāhib : « الْفَرَائِضِ ». |

Total : dernier n° 1793 (n° 1717 annulé), soit 1 792 anomalies ; prochain n° = 1794. Non résolus : 53, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p10.js, glossaire-p3.js : OK. `verif.js` : 2 088 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Un renvoi vise une fiche à venir : 43 (dans 21).
- `quizstat.js` (tout le cours) : A 2 058 | B 2 058 | C 2 058 | D 2 058. Unité 303 : 32 questions, 8 par position ; première réponse : A (la dernière de l'unité 302 était C) ; dernière : D ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 992 fiches chargées, erreurs 0, anomalies 0 ; rendu des 37 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 304 = zak-01-07-22, -23, -24, -25, -26, -27, -28, -29 (8 fiches). Sources : Mawāhib t. 2, p. 354–356 (Shamela 569/904–906) ; al-Dardīr / al-Dasūqī t. 1, p. 499–500 (21604/498–499) ; al-Kharashī à partir de 91/575 ; al-Mawwāq à partir de 21611/945 ; ʿUlaysh à partir de 21614/615. À la suite dans `zak-01-p10.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 303)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 21b ✓ (37 fiches sur 70)
Données : plan-p3.js v1.19 | manifeste.js v1.99 | glossaire-p3.js v2.92 | zak-01-p1 à -p9 figés | zak-01-p10.js v1.2
Quiz : A 2 058 | B 2 058 | C 2 058 | D 2 058 ; dernière réponse : D
Anomalies : dernier n° 1793 (n° 1717 annulé) ; prochain n° = 1794 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 304 = zak-01-07-22 à -29 (8 fiches), Mawāhib t. 2, p. 354–356
Textes attendus : aucun (lecture sur Shamela)
```
