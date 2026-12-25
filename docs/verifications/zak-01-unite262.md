# Rapport de vérification — unité 262 (2026-12-25) : qui rembourse quoi entre éleveurs

**Unité :** fiches zak-01-01-37b, -38, -39, -39b, -39c, -40, -41 (7 fiches), à la suite dans `zak-01-p2.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 268–269 (Shamela 569, pages 818–819). 37b, 39b et 39c sont absents du « ص » ; 40 et 41 n'y sont qu'en partie.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 440–443 (Shamela 21604, pages 439–442).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/513–515) ;
- al-Mawwāq (21611/826, 828–831) ;
- ʿUlaysh (21614/539–542) ;
- at-Tawḍīḥ (14442/801–809) ;
- Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/465–467).

**Fichiers :**
- `data/lecons/zak/zak-01-p2.js` v1.2 (≈ 126 Ko) ; une alerte de la fiche 31 mise à jour (n° 1539) ;
- `data/glossaire-p3.js` v2.60 (3 termes : « تَرَاجُع », « تَأَوُّل », « خَلِيطُ الْخَلِيطِ ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite262\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les dix anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 58 fragments arabes cherchés par empreintes dans les pages lues. 57 trouvés ; le dernier (39b) avait perdu sa première lettre, « فَفِي », rétablie d'après la page. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Exemples de notre part**, signalés en alerte pour 37b, 39b et 41 : les prix en euros. Même chose en 38 et 39.
3. **Corrections à la relecture** :
   - 39 : le mot « mashhûr » d'al-Kharashī porte sur le remboursement en valeur, et non sur le jour du prix ; la fiche le précise.
   - 39c : « aucun savant ne demande de bête ici », absent des textes, retiré.
   - 41 : la règle pratique dit maintenant combien de bêtes ont les voisins.
4. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
   - **Mashhūr** : 38 (le surplus compte dans le partage), 39 (la valeur, même pour une bête entière), 40 (l'associé de l'associé), 41 (deux tiers et un tiers ; le prix pour une partie de bête).
   - **Rājiḥ** : 39b, partage des deux bêtes ; jugement d'al-ʿAdawī (« وَيَنْبَغِي أَنْ يَكُونَ هَذَا الْقَوْلُ هُوَ الرَّاجِحَ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 41, « il doit une bête… » n'explique que le premier cas.
   - **Hukm** : `wajib`, sauf 39c : `haram`, qui vise l'acte du collecteur (signalé en alerte).
5. **Divergences notables** :
   - 38 : huit et six chameaux : accord ou non ;
   - 40 : partage du troupeau en parts inégales (ʿUlaysh l'admet ; al-ʿAdawī et at-Tawḍīḥ exigent le minimum dans chaque part) ;
   - 41 : sens de « بِالْقِيمَةِ » ; critique d'al-Mawwāq sur la formule de Khalīl.
6. **Calculs** relus : 9 + 6 = 15 chameaux, trois moutons, 3/5 et 2/5 ; 9 + 5 = 14, deux moutons, 9/7 et 5/7 ; 15 + 5 = 20, quatre moutons ; 100 + 25 = 125, 4/5 et 1/5 ; 80 + 40 + 40 = 160, deux bêtes, 1, 1/2 et 1/2 ; 80 + 40 = 120, une bête, 2/3 et 1/3 ; 15 + 5 + 5 = 25 chameaux, une chamelle d'un an, ou cinq moutons si l'on sépare.
   - Point laissé par l'unité 261 : « تِسْعَةُ أَسْبَاعٍ » et « خَمْسَةُ أَسْبَاعٍ » sont justes : ce sont des septièmes d'un seul mouton, et leur somme, quatorze septièmes, fait deux moutons.
7. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire (0 écart).

## Anomalies n° 1543 à 1552

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1543 | 37b | Al-Dardīr (21604/439) : « بِأَنْ تَفِيضَ قِيمَةُ الْمَأْخُوذِ ». | **Précisé** : « تُفَضَّ », lecture proposée ; Ibn ʿArafa emploie ce verbe (16968/466). |
| 1544 | 37b | Al-Dardīr (21604/439) : « رَاجَعَ الْمَأْخُوذَ مِنْهُ ». | **Corrigé** d'après al-Kharashī : « الْمَأْخُوذُ ». |
| 1545 | 38 | Al-Dasūqī (21604/440) : « شَاةً وَسَبْعِينَ ». | **Corrigé** d'après la même page : « وَسُبُعَيْنِ ». |
| 1546 | 39 | Mawāhib (569/818) : « بِجُزْءٍ وَحِقَّةٍ ». | **Corrigé** d'après Ibn ʿArafa (16968/466) : « بِجُزْءٍ مِنْ حِقَّةٍ ». |
| 1547 | 39 | Mawāhib (569/819) : « عَلَى أَهْلِ الْمَذْهَبِ ». | **Corrigé** d'après Ibn ʿArafa (16968/466) : « عَلَى أَصْلِ أَشْهَبَ ». |
| 1548 | 39b | Al-Dasūqī (21604/441) : « فَلَا يَنْقُصُ ». | **Corrigé** d'après al-Kharashī : « يُنْقَضُ ». |
| 1549 | 39c | Al-Dardīr (21604/441) : « فَلَا تُرَاجِعُ ». | **Corrigé** d'après at-Tawḍīḥ : « فَلَا تَرَاجُعَ ». |
| 1550 | 40 | Al-Dardīr (21604/441) : « ذَوِي ثَمَانِينَ ». | **Corrigé** d'après al-Kharashī et ʿUlaysh : « ذَوَيْ ». |
| 1551 | 40 | Al-Dasūqī (21604/441) : « كَالْخَيْطِ الْوَاحِدِ ». | **Corrigé** : « كَالْخَلِيطِ ». |
| 1552 | 41 | ʿUlaysh (21614/542) : « بِذِي خَمْسَةٍ وَبِعَشَرَةٍ مِنْهَا صَاحِبُ عَشَرَةٍ ». | **Précisé** : mots manquants ; sens rétabli d'après ses calculs, lecture proposée. |

N° 1539 (fiche 31) : la lecture « بِنَقِيضِ », proposée à l'unité 261, est **confirmée** par Ibn ʿArafa (16968/465).

Total : 1 552 ; prochain n° = 1553. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p2.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et fiches de la zakât) : 1 984 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 802 | B 1 802 | C 1 802 | D 1 802.
  - Unité 262 (28 questions) : 7 par position ; première réponse : C (la dernière de l'unité 261 était B) ; dernière réponse : D ; aucune position répétée.
- `controle_site.py` : données de tout le site : 1 748 fiches, erreurs 0, anomalies 0 ; rendu des 54 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 41 relue à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 263 = zak-01-01-42, -42b, -43, -44, -45, -46, -47 (7 fiches : le collecteur, son départ et son passage). Sources : Mawāhib t. 2, p. 269–273 (Shamela 569/819–823) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 443 (21604/442) ; al-Kharashī à partir de 91/515 ; al-Mawwāq à partir de 21611/831 ; ʿUlaysh à partir de 21614/542 ; at-Tawḍīḥ à partir de 14442/810. À la suite dans `zak-01-p2.js` (≈ 126 Ko : place pour une unité).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 262)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 41 ✓ (54 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.91 | glossaire-p3.js v2.60 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.2
Quiz : A 1 802 | B 1 802 | C 1 802 | D 1 802 ; dernière réponse : D
Anomalies : 1 552 ; prochain n° = 1553 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 263 = zak-01-01-42 à -47 (7 fiches), Mawāhib t. 2, p. 269–273
Textes attendus : aucun (lecture sur Shamela)
```
