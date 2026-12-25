# Rapport de vérification — unité 258 (2026-12-25) : la zakât des bovins, des moutons et des chèvres

**Unité :** fiches zak-01-01-13, -14, -15, -16, -17, -18, -18b, -18c (8 fiches), à la suite dans `zak-01-p1.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 260–263 (Shamela 569, pages 810–813). Les segments 18b et 18c sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 435 (Shamela 21604, page 434).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/505–506) ;
- al-Mawwāq (21611/816–820) ;
- ʿUlaysh (21614/532–534) ;
- at-Tawḍīḥ (14442/777–781).

**Fichiers :**
- `data/lecons/zak/zak-01-p1.js` v1.2 (≈ 139 Ko ; limite : 200 Ko) ;
- `data/glossaire-p3.js` v2.56 (8 termes : « تَبِيع », « مُسِنَّة », « شَاة », « جَذَعُ الْغَنَمِ », « ثَنِيُّ الْغَنَمِ », « تَيْس », « سَخْلَة », « ذَاتُ الْعَوَارِ ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite258\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés par programme dans les pages lues. 59 sont trouvés ; les deux autres, « ثُلُثَيْنِ » (14) et « كَانَا فِي الْبَقَرِ » (15), sont des lectures proposées, signalées en alerte (n° 1526 et 1528). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 16, 18b : deux exemples touchaient à des règles non traitées ici (naissance qui complète le nombre, troupeau commun) ; remplacés ;
   - 18 : règle limitée à un troupeau de chèvres, comme chez al-Dasūqī et ʿUlaysh ;
   - 18c : « mashhūr » était attaché à la bête à défaut ; at-Tawḍīḥ ne le dit que du troupeau entièrement excellent ou mauvais ; déplacé.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 13, on n'impose pas la femelle ; 14, la vache a trois ans (déduit par at-Tawḍīḥ : alerte) ; 15, le choix au collecteur ; 17 et 18, le jadhaʿ, mouton ou chèvre ; 18c, une bête moyenne même si tout est excellent ou mauvais.
   - **Shādh** : 13, imposer la femelle (« وَالشَّاذُّ لِابْنِ حَبِيبٍ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 16, retirer « كُلِّ » du texte.
   - **Hukm** : `wajib` pour les huit ; nature `shart` pour 17 (l'âge).
4. **Divergences notables** :
   - 14 : l'âge de la vache : trois ans, deux, ou quatre.
   - 15 : une seule solution dans le troupeau : elle s'impose, ou le propriétaire choisit (at-Tawḍīḥ, cité dans Mawāhib).
   - 17 : l'âge du jadhaʿ : quatre avis.
   - 18c : bête à défaut : avec ou sans l'accord du propriétaire.
5. **Calculs** : les paliers des bovins ont été recalculés ; la méthode de division donne un partage exact pour chaque dizaine de 60 à 400.
6. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1526 à 1531

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1526 | 14 | Mawāhib (569/811) : « وَإِنْ كَانَ ثَلَاثِينَ فَمُسِنَّتَانِ ». | **Corrigé** d'après le sens et ʿUlaysh (21614/532) : « ثُلُثَيْنِ » ; lecture proposée. |
| 1527 | 14 | Al-Dasūqī (21604/434) : « فَإِذَا بَلَغَتْ سَنَتَيْنِ ». | **Corrigé** d'après al-Kharashī : « سِتِّينَ ». |
| 1528 | 15 | Al-Mawwāq (21611/818) : « كَإِنَاءٍ فِي الْبَقَرِ ». | **Corrigé** d'après le sens : « كَانَا » ; lecture proposée. |
| 1529 | 18 | Al-Mawwāq (21611/818) : « وَالتَّيْسُ دُونَ الْعَمَلِ ». | **Corrigé** d'après Mawāhib : « دُونَ الْفَحْلِ ». |
| 1530 | 18c | Al-Dardīr (21604/434) : « الَّتِي تَبْلُغُ سِنَّ الْإِجْزَاءِ », négation manquante. | **Corrigé** d'après ʿUlaysh (21614/534). |
| 1531 | 18c | Al-Dasūqī (21604/434) : « لِبُلُوغِهَا مِنْ الْإِجْزَاءِ ». | **Corrigé** d'après al-Kharashī : « سِنَّ ». |

Relevés chez les témoins, sans effet et non numérotés : al-Kharashī (91/505), « تَبِيعٌ » absent du matn ; al-Dasūqī (21604/434), « قَرِينَهُ » pour « قَرْنَيْهِ » ; al-ʿAdawī (91/506), « الْخِطَابِ » pour « الْحَطَّابِ ».

Total : 1 531 ; prochain n° = 1532. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p1.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et zak-01-p1.js) : 1 969 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 772 | B 1 772 | C 1 772 | D 1 772.
  - Unité 258 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 257 était A) ; dernière réponse : B.
- `controle_site.py` : données de tout le site : 1 718 fiches, erreurs 0, anomalies 0 ; rendu des 24 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 18 relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 259 = zak-01-01-19, -20, -20b, -20c, -21, -22, -22b, -23 (8 fiches : additionner deux espèces voisines). Sources : Mawāhib t. 2, p. 263–264 (Shamela 569/813–814) ; al-Dardīr / al-Dasūqī à partir du t. 1, p. 436 (21604/435) ; al-Kharashī 91/506–507 ; al-Mawwāq à partir de 21611/820 ; ʿUlaysh 21614/534–535 ; at-Tawḍīḥ à partir de 14442/781. `zak-01-p1.js` atteindra environ 185 Ko : ouvrir ensuite `zak-01-p2.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 258)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 18c ✓ (24 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.90 | glossaire-p3.js v2.56 | zak-01-p1.js v1.2
Quiz : A 1 772 | B 1 772 | C 1 772 | D 1 772 ; dernière réponse : B
Anomalies : 1 531 ; prochain n° = 1532 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 259 = zak-01-01-19 à -23 (8 fiches), Mawāhib t. 2, p. 263–264
Textes attendus : aucun (lecture sur Shamela)
```
