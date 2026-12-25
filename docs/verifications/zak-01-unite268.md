# Rapport de vérification — unité 268 (2026-12-25) : ce que l'on n'additionne pas, ce que l'on compte, quand la zakât devient due

**Unité :** fiches zak-01-02-14b, -14c, -15, -16, -17, -18, -19, -20 (8 fiches). Suite du faṣl zak-01-02 (la zakât des récoltes et des fruits).
**Source :** Mawāhib al-Jalīl, t. 2, p. 282–287 (Shamela 569, pages 832–837). Les segments 14b et 14c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 450–451 (Shamela 21604, pages 449–450).
**Témoins :** al-Kharashī et al-ʿAdawī (91/525–527) ; al-Mawwāq (21611/845, 851–856) ; ʿUlaysh (21614/554–556) ; at-Tawḍīḥ (14442/822, 825–827) ; Ibn ʿArafa (16968/478–480).

**Fichiers :**
- `data/lecons/zak/zak-01-p3.js` v1.3 (≈ 190 Ko ; **figé** : les fiches suivantes iront dans `zak-01-p4.js`) ;
- `data/glossaire-p3.js` v2.65 (9 termes : عَلَس, دُخْن, ذُرَة, أُرْز, سِمْسِم, قُرْطُم, كَتَّان, قَتّ, إِفْرَاك) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite268\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 44 fragments arabes cherchés par empreintes dans les pages lues : 44 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 20 : ajout de l'avis de Mālik dans la Mudawwana (al-Mawwāq, 21611/856), qui fonde la règle.
   - 05 (unité 266) : la lecture proposée au n° 1585 est confirmée par al-Mawwāq (21611/853), « مِمَّا لَا مَالِكَ لَهُ » ; alerte mise à jour.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; 19 : al-Dasūqī emploie le mot même. 14b : pour trois, deux et deux wasq, al-Dardīr signale que l'avis d'Ibn ʿArafa a été jugé plus fort.
   - **Mashhūr** : 14c (chaque grain à part) ; 15 (radis et carthame soumis, lin non) ; 19 (à la maturité).
   - **Rājiḥ** : 14b (Ibn ʿArafa, « وَرُجِّحَ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 15 (sens de « comme l'olive »).
   - **Hukm** : `wajib` 7, `mubah` 1 (18).
4. **Divergences notables** :
   - 14c : l'ʿalas s'ajoute au blé selon Mālik et la plupart de ses élèves ; Khalīl suit Ibn al-Qāsim ;
   - 19 : grain formé ou grain sec ;
   - 20 : l'héritier ajoute-t-il sa part à sa propre récolte, si la mort a eu lieu après la maturité et que l'ensemble n'atteint pas le minimum ?
5. **Calculs** relus : 120 + 120 = 240, 360 en tout ; 200 + 50 = 250 ; 320 au dixième : 32 ; 180 + 120 sans addition ; 300 au dixième : 30, et 240 : 24 ; 270 + 40 = 310 : 31 ; 500 / 2 = 250 ; 200 + 150 = 350.

## Anomalies n° 1596 et 1597

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1596 | 15 | Mawāhib (569/834), al-Lakhmī : « الزَّيْتُونُ أَجْنَاسٌ ». | **Corrigé** d'après al-Mawwāq (21611/853) : « الزُّيُوتُ ». |
| 1597 | 18 | Al-Dasūqī (21604/450) et al-ʿAdawī (91/526) : « يَضْرِبُهَا ». | **Corrigé** d'après ʿUlaysh (21614/555) : « يَضُرُّهَا ». |

Le n° 1585 passe de **précisé** à **corrigé**. Total : 1 597 ; prochain n° = 1598. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` : 2 005 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 843 | B 1 843 | C 1 843 | D 1 843. Unité 268 : 32 questions, 8 par position ; première réponse : C ; dernière : D ; aucune position répétée.
- `controle_site.py` : 1 787 fiches, erreurs 0, anomalies 0 ; rendu des 94 fiches de la zakât (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 19 relue à l'écran. (Un avis ajouté ensuite dans 20 ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 269 = zak-01-02-21, -22, -22b et suivantes (Mawāhib t. 2, à partir de la p. 287 ; Shamela 569/837), dans une nouvelle partie `zak-01-p4.js` (à ajouter au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 268)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 : 24 fiches sur 38
Données : plan-p3.js v1.9 | manifeste.js v1.92 | glossaire-p3.js v2.65 | zak-01-p1.js v1.3, -p2.js v1.4, -p3.js v1.3 (figés)
Quiz : A 1 843 | B 1 843 | C 1 843 | D 1 843 ; dernière réponse : D
Anomalies : 1 597 ; prochain n° = 1598 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 269 = zak-01-02-21 et suivantes, Mawāhib t. 2, à partir de la p. 287
Textes attendus : aucun (lecture sur Shamela)
```
