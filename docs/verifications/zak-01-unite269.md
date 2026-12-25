# Rapport de vérification — unité 269 (2026-12-25) : la récolte vendue ou léguée, l'estimation des fruits sur l'arbre

**Unité :** fiches zak-01-02-21, -22, -22b, -23, -23b, -24, -24b, -24c (8 fiches), dans une nouvelle partie, `zak-01-p4.js`. Suite du faṣl zak-01-02.
**Source :** Mawāhib al-Jalīl, t. 2, p. 287–289 (Shamela 569, pages 837–839). Les segments 22b, 23b, 24b et 24c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 451–454 (Shamela 21604, pages 450–453).
**Témoins :** al-Kharashī et al-ʿAdawī (91/527–529) ; al-Mawwāq (21611/847, 856–860) ; ʿUlaysh (21614/556–559) ; at-Tawḍīḥ (14442/822–823, 828–830, 835) ; Ibn ʿArafa (16968/480–481).

**Fichiers :**
- `data/lecons/zak/zak-01-p4.js` v1.0 (nouveau) ;
- `data/manifeste.js` v1.93 (ajout de `zak-01-p4.js`) ;
- `data/glossaire-p3.js` v2.66 (3 termes : مُوصًى لَهُ, خَرْص, خَارِص) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite269\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 50 fragments arabes cherchés par empreintes dans les pages lues : 47 trouvés, 3 vérifiés par lecture :
   - « فَعَلَيْهِ أَنْ يَتَوَخَّى قَدْرَهُ… » (21), collé au mot suivant dans l'édition en ligne ;
   - « لَا يُخْرَصُ الزَّيْتُونُ… » (23), al-Mawwāq, page 21611/847, lue à l'unité 267 ;
   - « وَالنَّخْلُ إذَا أَزْهَتْ… » (23b), à cheval sur deux pages d'al-Mawwāq (21611/858–859).
   Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 22b : transcription du terme « مُوصًى لَهُ » complétée (« moûsan lahou »).
   - 23 : page d'al-Mawwāq rectifiée (847).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 22 (d'après la note d'al-ʿAdawī, signalé en alerte) ; 23 (seuls les dattes et le raisin s'estiment) ; 24b (rien n'est retiré pour ce qui tombe).
   - **Hukm** : `wajib` 5 ; `mubah` 3 (23, 23b, 24c). Les textes ne qualifient pas l'estimation ; choix expliqué en alerte dans la fiche 23.
4. **Divergences notables** :
   - 22 : la zakât se prend-elle sur l'acheteur (Ibn al-Qāsim) ou non (Ashhab, Saḥnūn, Ibn Rushd) ; grain détruit par une catastrophe naturelle : al-Dardīr et al-Dasūqī s'opposent ;
   - 22b : legs fait avant ou après la maturité ;
   - 24 : évaluer plusieurs palmiers ensemble.
5. **Calculs** relus : 500 au dixième : 50 ; 400 au dixième : 40, et 2 000 euros : 200 ; un quart de 400 : 100 ; 450 moins un tiers : 300 ; 600 moins un tiers : 400, au dixième : 40 ; 900 moins un tiers : 600.

## Anomalies n° 1598 à 1600

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1598 | 22 | Al-ʿAdawī (91/527) attribue à « ابْنُ الْقَاسِمِ » l'avis qui ne demande rien à l'acheteur. | **Corrigé** d'après at-Tawḍīḥ (14442/835) et al-Dasūqī : « أَشْهَبَ ». |
| 1599 | 22 | Al-Dasūqī (21604/451) : « وَيَتَّبِعُ بِهَا الْبَهَائِمَ ». | **Précisé** : « الْبَائِعَ », lecture proposée. |
| 1600 | 24 | Mawāhib (569/839) : « وَحَرَزَ كَمْ يَنْقُصُ ». | **Corrigé** d'après la suite de la même phrase : « وَحَزَرَ ». |

Total : 1 600 ; prochain n° = 1601. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p4.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : 2 008 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 851 | B 1 851 | C 1 851 | D 1 851. Unité 269 : 32 questions, 8 par position ; première réponse : B ; dernière : C ; aucune position répétée.
- `controle_site.py` : 1 795 fiches, erreurs 0, anomalies 0 ; rendu des 102 fiches de la zakât (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 22 relue à l'écran. La nouvelle partie est bien chargée par le manifeste. (Transcription d'un terme et une page de référence corrigées ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 270 = zak-01-02-25, -26, -27, -27b, -28, -28b (Mawāhib t. 2, p. 289–290 ; Shamela 569/839–840), synthèse et audit de fin de faṣl.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 269)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 : 32 fiches sur 38
Données : plan-p3.js v1.9 | manifeste.js v1.93 | glossaire-p3.js v2.66 | zak-01-p1.js v1.3, -p2.js v1.4, -p3.js v1.3 (figés) | zak-01-p4.js v1.0
Quiz : A 1 851 | B 1 851 | C 1 851 | D 1 851 ; dernière réponse : C
Anomalies : 1 600 ; prochain n° = 1601 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 270 = fin du faṣl zak-01-02, synthèse et audit, Mawāhib t. 2, p. 289–290
Textes attendus : aucun (lecture sur Shamela)
```
