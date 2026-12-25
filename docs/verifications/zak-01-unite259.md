# Rapport de vérification — unité 259 (2026-12-25) : la zakât des troupeaux mêlés

**Unité :** fiches zak-01-01-19, -20, -20b, -20c, -21, -22, -22b, -23 (8 fiches), à la suite dans `zak-01-p1.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 263–264 (Shamela 569, pages 813–814). Les segments 20b, 20c et 22b sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435–437 (Shamela 21604, pages 434–436).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/506–507) ;
- al-Mawwāq (21611/820–822) ;
- ʿUlaysh (21614/534–536) ;
- at-Tawḍīḥ (14442/781–785).

**Fichiers :**
- `data/lecons/zak/zak-01-p1.js` v1.3 (≈ 177 Ko ; limite : 200 Ko ; partie complète) ;
- `data/glossaire-p3.js` v2.57 (4 termes : « بُخْت », « عِرَاب », « جَامُوس », « ضَأْن ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite259\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 42 fragments arabes cherchés par programme dans les pages lues. 40 sont trouvés ; les deux autres, « فَلِلسَّاعِي » (20c) et « وَمِثْلِهَا مَعْزًا (أَوْ) لَمْ يَتَسَاوَيَا » (21), sont des lectures corrigées, signalées en alerte (n° 1532 et 1533). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Référence corrigée** : 19 : le début du segment se trouve chez al-Dardīr à la p. 435 (page 434) ; ajouté.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 20c, on prend dans le groupe le plus nombreux (at-Tawḍīḥ).
   - **Non précisé** : 21 et 22, l'avis d'Ibn al-Qāsim ; al-Dasūqī le dit « مَذْهَبُ ابْنِ الْقَاسِمِ », sans autre statut.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces pages.
   - **Hukm** : `wajib` pour les huit.
4. **Divergences notables** :
   - 20b : Ibn Lubāba n'additionne pas moutons et chèvres.
   - 20c : Ibn Maslama laisse le choix au collecteur quand le petit groupe atteint quarante.
   - 21, 22 : Saḥnūn prend toujours dans le grand groupe.
   - 23 : difficulté soulevée par al-Bājī, avec la réponse d'Ibn Yūnus et d'al-Dardīr.
5. **Calculs** : les 20 cas de moutons et de chèvres cités dans les fiches 20c à 22b ont été recalculés par programme : tous concordent. Les cas de bovins ont été refaits à la main.
6. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule ; celle de 22 renvoie aux deux conditions de la fiche 21.

## Anomalies n° 1532 à 1535

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1532 | 20c | Mawāhib (569/814) : « فَإِنْ عُدِمَا فَلَيْسَ لِلسَّاعِي أَنْ يُكَلِّفَهُ », contraire à la fin du passage. | **Corrigé** d'après al-Dasūqī et ʿUlaysh (sens) : « فَلِلسَّاعِي ». |
| 1533 | 21 | Al-Dardīr (21604/435) : « وَمِثْلِهَا (أَوْ) مَعْزًا لَمْ يَتَسَاوَيَا ». | **Corrigé** d'après le matn : « وَمِثْلِهَا مَعْزًا (أَوْ) لَمْ يَتَسَاوَيَا ». |
| 1534 | 22 | Mawāhib (569/813), trois bêtes dues : « الْمُوجِبَ لِلشَّاةِ الثَّانِيَةِ ». | **Corrigé** d'après al-Dasūqī et al-Kharashī : « الثَّالِثَةِ ». |
| 1535 | 22b | Al-Dardīr (21604/435) : « وَالْمَضْمُونُ عَلَى حِدَةٍ ». | **Corrigé** d'après al-Kharashī : « الْمَضْمُومُ ». |

Relevés chez les témoins, sans effet et non numérotés : al-Kharashī (91/507), « وَإِنْ تَسَاوَيَا » dans le matn ; al-Mawwāq (21611/821), « وَجَبَتْ الشَّاةُ الرَّابِعَةُ » où l'on attend « أَوْجَبَتْ ».

Total : 1 535 ; prochain n° = 1536. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p1.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et zak-01-p1.js) : 1 973 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 780 | B 1 780 | C 1 780 | D 1 780.
  - Unité 259 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 258 était B) ; dernière réponse : A.
- `controle_site.py` : données de tout le site : 1 726 fiches, erreurs 0, anomalies 0 ; rendu des 32 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 21 relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 260 = zak-01-01-24, -25, -26, -27, -28, -29, -29b (7 fiches : troupeaux échangés, vendus ou rendus). Sources : Mawāhib t. 2, p. 264–266 (Shamela 569/814–816) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 437 (21604/436) ; al-Kharashī à partir de 91/507 ; al-Mawwāq à partir de 21611/822 ; ʿUlaysh à partir de 21614/536 ; at-Tawḍīḥ à partir de 14442/785. **Ouvrir `zak-01-p2.js`** et l'ajouter au manifeste (v1.91).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 259)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 23 ✓ (32 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.90 | glossaire-p3.js v2.57 | zak-01-p1.js v1.3
Quiz : A 1 780 | B 1 780 | C 1 780 | D 1 780 ; dernière réponse : A
Anomalies : 1 535 ; prochain n° = 1536 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 260 = zak-01-01-24 à -29b (7 fiches), Mawāhib t. 2, p. 264–266
Textes attendus : aucun (lecture sur Shamela)
```
