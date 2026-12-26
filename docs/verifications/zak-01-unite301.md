# Rapport de vérification — unité 301 (2026-12-26) : le gardien, les cœurs à gagner, l'esclave à libérer, le prisonnier

**Unité :** fiches zak-01-07-12b, -12c, -12d, -13, -13b, -14, -15 (7 fiches), dans une nouvelle partie, `zak-01-p10.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 350–351 (Shamela 569, pages 900–901). Les segments 12b, 12c, 12d et 13b sont sans « ص » et sans commentaire propre d'al-Ḥaṭṭāb.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 495–496 (Shamela 21604, pages 494–495).
**Témoins :** al-Kharashī et al-ʿAdawī (91/571–572) ; al-Mawwāq (21611/938–939) ; ʿUlaysh (21614/609–612).

**Fichiers :**
- `data/lecons/zak/zak-01-p10.js` v1.0 (nouveau, ≈ 40 Ko) ;
- `data/manifeste.js` v1.99 (ajout de `zak-01-p10.js`) ;
- `data/plan-p3.js` v1.19 (titre de 12c) ;
- `data/glossaire-p3.js` v2.90 (3 termes : زَكَاةُ الْفِطْرِ، الْمُؤَلَّفَةُ قُلُوبُهُمْ، وَلَاء) ;
- inchangés : le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite301\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 42 fragments arabes cherchés par empreintes dans les pages lues (hors titre du bāb, dans l'en-tête) : 40 trouvés ; 2 sont collés au mot suivant dans le texte en ligne (12b, « كَالْفَقْرِ فَيُعْطَى » ; 13, « وَلَا يُجْزِئُهُ »), vérifiés à la lecture. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Titre corrigé** : 12c : « selon Khalīl, cette règle demeure », car l'avis rapporté comme le plus fort est contraire.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour six fiches ; **différent de Khalīl en 12c** pour le non-musulman (al-Dasūqī et ʿUlaysh, qui citent al-Qabbāb ; al-Dardīr ne le discute pas).
   - **Mashhūr** : 12c (al-Qabbāb, par al-Dasūqī), 14 (al-Ḥaṭṭāb), 15 (Ibn Bashīr, par al-Mawwāq ; al-Ḥaṭṭāb).
   - **Rājiḥ** : 12c (al-Lakhmī et Ibn ʿAṭiyya, « رَجَّحَهُ », al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 15.
   - **Hukm** : `wajib` 5, `mubah` 2 (12c, 12d).
4. **Divergences notables** :
   - 12c : qui est visé ; la part a-t-elle pris fin ? ;
   - 13 : le dernier avis de Mālik ;
   - 14 : deux lectures de la phrase de Khalīl ;
   - 15 : se racheter avec sa propre zakât : al-Dasūqī et ʿUlaysh critiquent ce que rapporte al-Ḥaṭṭāb.

## Anomalies n° 1785 à 1787

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1785 | 12c | Al-Dasūqī (21604/494) : « وَالرَّاجِحُ خِلَافَةُ » ; al-Mawwāq (21611/938) : « لِيَتَأَلَّقُوا ». | **Corrigé** : « خِلَافُهُ » (ʿUlaysh) ; « لِيَتَأَلَّفُوا » (al-Kharashī et le sens). |
| 1786 | 12d | Al-Dasūqī (21604/495) : « عَنْ حَبِيبٍ عَنْ مَالِكٍ ». | **Corrigé** d'après al-Mawwāq et ʿUlaysh : « ابْنِ حَبِيبٍ ». |
| 1787 | 14 | Al-Mawwāq (21611/939) : « حُرَّةٌ عَلَى الْمُسْلِمِينَ ». | **Corrigé** d'après Mawāhib : « عَنْ الْمُسْلِمِينَ ». |

Total : dernier n° 1787 (n° 1717 annulé), soit 1 786 anomalies ; prochain n° = 1788. Non résolus : 53, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p10.js, manifeste.js, plan-p3.js, glossaire-p3.js : OK. `verif.js` : 2 084 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Un renvoi vise une fiche à venir : 17b (dans 02b).
- `quizstat.js` (tout le cours) : A 2 043 | B 2 043 | C 2 043 | D 2 043. Unité 301 : 28 questions, 7 par position ; première réponse : B (la dernière de l'unité 300 était C) ; dernière : C ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 977 fiches chargées, erreurs 0, anomalies 0 ; la nouvelle partie est chargée par le manifeste ; rendu des 22 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 12c relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 302 = zak-01-07-15b, -16, -16b, -16c, -16d, -17, -17b (7 fiches). Sources : Mawāhib t. 2, p. 351 (Shamela 569/901) ; al-Dardīr / al-Dasūqī t. 1, p. 496–497 (21604/495–496) ; al-Kharashī à partir de 91/572 ; al-Mawwāq à partir de 21611/939 ; ʿUlaysh à partir de 21614/612. À la suite dans `zak-01-p10.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 301)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 15 ✓ (22 fiches sur 70)
Données : plan-p3.js v1.19 | manifeste.js v1.99 | glossaire-p3.js v2.90 | zak-01-p1 à -p9 figés | zak-01-p10.js v1.0
Quiz : A 2 043 | B 2 043 | C 2 043 | D 2 043 ; dernière réponse : C
Anomalies : dernier n° 1787 (n° 1717 annulé) ; prochain n° = 1788 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 302 = zak-01-07-15b à -17b (7 fiches), Mawāhib t. 2, p. 351
Textes attendus : aucun (lecture sur Shamela)
```
