# Rapport de vérification — unité 270 (2026-12-25) : estimations divergentes, désastre, surplus, qualité de ce que l'on donne ; synthèse et audit de fin de faṣl

**Unité :** fiches zak-01-02-25, -26, -27, -27b, -28, -28b (6 fiches) et fiche de synthèse zak-01-02-syn (tableau des 38 règles, quiz de 8 questions). **Le faṣl zak-01-02 (la zakât des récoltes et des fruits) est terminé.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 289–290 (Shamela 569, pages 839–840). Le segment 27b est absent du « ص ». Synthèse : les 38 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 454–455 (Shamela 21604, pages 453–454).
**Témoins :** al-Kharashī et al-ʿAdawī (91/530–531) ; al-Mawwāq (21611/859–861) ; ʿUlaysh (21614/559–561) ; at-Tawḍīḥ (14442/830–834) ; Ibn ʿArafa (16968/481–484).

**Fichiers :**
- `data/lecons/zak/zak-01-p4.js` v1.1 ;
- `data/lecons/zak/zak-01-p3.js` v1.4 (deux retouches, voir l'audit ; figé) ;
- `data/glossaire-p3.js` v2.67 (1 terme : جَائِحَة) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite270\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 38 segments, 38 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Termes identiques au glossaire (0 écart).
- **Anomalies du faṣl** : n° 1571 à 1602, toutes signalées dans les fiches.
- **Corrections** :
  - fiche 06 : « fiche suivante sur l'arrosage » renvoyait en fait à la fiche 07 ; le numéro est maintenant écrit ;
  - fiche 08, n° 1589 : la correction est confirmée par Ibn ʿArafa (16968/483), « أَصْلُ مَائِهِ الْعُشْرُ؛ لِأَنَّ السَّقْيَ مِنْهُ غَلَّةٌ ».
- **Alertes en attente** : les 8 restent ouvertes ; aucune n'est bloquante et aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 32, `mubah` 4, `fard` 1, `mandub` 1.

## Contrôles
1. **Traçabilité** : 32 fragments arabes cherchés par empreintes dans les pages lues : 32 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 26 : ʿAbd ar-Raḥmān, cité par al-Kharashī, est le grand-père d'al-Ujhūrī (ʿUlaysh) ; identification rectifiée.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les six fiches ; 27 : pour la règle, le statut étant traité en 27b.
   - **Mashhūr** : 26 (rien n'est dû si le reste est trop petit) ; 28b (une sorte, ou la moyenne).
   - **Rājiḥ** : 27b (« وَهُوَ تَأْوِيلُ الْأَكْثَرِ وَالْأَرْجَحُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 27 (récolte plus petite que l'estimation) ; 28b (deux sortes de dattes).
   - **Hukm** : `wajib` 5, `mandub` 1 (27, selon la lettre de Khalīl ; la fiche et 27b disent que la lecture la plus forte est l'obligation).
4. **Divergences notables** :
   - 26 : de quelles pertes parle Khalīl ; l'acheteur doit-il avoir réclamé ;
   - 28b : raisins secs de plusieurs sortes (al-Dardīr, al-Lakhmī).
5. **Calculs** relus : 10 + 9 + 8 = 27, tiers 9 ; 10 + 9 + 5 = 24, tiers 8 ; (320 + 340) / 2 = 330 ; (280 + 320) / 2 = 300 ; 400 − 160 = 240, 400 − 50 = 350 ; 380 au dixième : 38, et 320 : 32 ; 280 + 30 = 310.
6. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalies n° 1601 et 1602

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1601 | 26 | Mawāhib (569/839) : « الثُّلُثَ حِينَ يَرْجِعُ ». | **Corrigé** d'après al-ʿAdawī (91/530) : « حَتَّى يَرْجِعَ ». |
| 1602 | 26 | Mawāhib (569/839) : une phrase imprimée deux fois. | **Précisé** : la première est hors de sa place. |

Total : 1 602 ; prochain n° = 1603. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` : 2 009 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 859 | B 1 859 | C 1 859 | D 1 859. Unité 270 : 32 questions (synthèse comprise), 8 par position ; première réponse : B ; dernière : A ; aucune position répétée.
- `controle_site.py` : 1 801 fiches, erreurs 0, anomalies 0 ; rendu des 109 pages de la zakât (107 fiches et 2 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran. (Trois formulations corrigées ensuite, dans 06, 26 et l'en-tête ; syntaxe et gabarit revérifiés.)

## Verdict
6 fiches `verifie`, synthèse faite. Faṣl zak-01-02 terminé.

## Suite
Prochaine unité : 271 = squelette du faṣl zak-01-03 (la zakât de l'or et de l'argent). Source : Mawāhib t. 2, p. 290–310 (Shamela 569/840–860), 37 lemmes du « ص » ; al-Dardīr t. 1, p. 455–466 (21604/454–465) ; premier segment : « وَفِي مِائَتَيْ دِرْهَمٍ شَرْعِيٍّ ».
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 270)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ (38 fiches et synthèse) | zak-01-03 : squelette à faire
Données : plan-p3.js v1.9 | manifeste.js v1.93 | glossaire-p3.js v2.67 | zak-01-p1.js v1.3, -p2.js v1.4, -p3.js v1.4 (figés) | zak-01-p4.js v1.1
Quiz : A 1 859 | B 1 859 | C 1 859 | D 1 859 ; dernière réponse : A
Anomalies : 1 602 ; prochain n° = 1603 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 271 = squelette de zak-01-03 (or et argent), Mawāhib t. 2, p. 290–310
Textes attendus : aucun (lecture sur Shamela)
```
