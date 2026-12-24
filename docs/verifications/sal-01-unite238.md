# Rapport de vérification — unité 238 (2026-12-24) : les funérailles (le salut, le retardataire, le linceul et les dettes)

**Unité :** fiches sal-01-21-24, -24b, -25, -25b, -26, -26b, -26c, -27 (8 fiches), dans un nouveau fichier `sal-01-p48.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 217–218 (Shamela 569, pages 767–768) ; p. 214 pour 25b. Les segments 24b, 25b, 26b et 26c sont absents du « ص » ; en 27, le « ص » porte seulement « إنْ فُقِدَ الدَّيْنُ ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413–414 (Shamela 21604, pages 412–413).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/472–474) ;
- al-Mawwāq (21611/758–760) ;
- ʿUlaysh (21614/476–478) ;
- at-Tawḍīḥ (14442/637, 654–655).

**Fichiers :**
- `data/lecons/sal/sal-01-p48.js` v48.0 (nouveau, ≈ 44 Ko) ;
- `data/manifeste.js` v1.85 (ajout de p48) ;
- `data/glossaire-p3.js` v2.37 (3 termes : « دَيْن », « رَهْن », « وَارِث ») ;
- inchangés : plan-p3.js v1.6, sal-01-p47.js v47.3 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite238\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1384 à 1389).
2. **Attributions** : 25, l'avis d'entrer tout de suite est rapporté de Mālik par Ashhab, puis choisi par Ibn Rushd et Sanad (al-Ḥaṭṭāb) et par Ibn Ḥabīb (al-Kharashī).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 24, 24b, 25, 26, 26b, 26c et 27. En 25b, discuté : al-Dardīr et al-Bannānī suivent Khalīl ; al-ʿAdawī, après ar-Rammāṣī, retient l'avis de la Mudawwana.
   - **Mashhūr** : 24 (ne pas rendre le salut, ʿUlaysh).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; en 27, il explique la condition posée par Khalīl.
   - **Hukm** : `fard` (24), `mandub` (24b, 26), `wajib` (25, 25b, 26b, 26c), `mubah` (27, faute de statut dans le texte).
4. **Divergences notables** :
   - 24 : rendre le salut à l'imam (al-Wāḍiḥa) ou non (la Mudawwana).
   - 24b : tous ceux qui suivent l'imam, ou le premier rang (al-Ujhūrī).
   - 25 : attendre (la Mudawwana) ou entrer tout de suite (Ashhab, Ibn Rushd, Sanad).
   - 26 : recommandé (al-Dardīr) ou obligatoire (al-Bannānī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf les verbes « سَمَّعَ » (24b) et « وَالَى » (25b), définis dans les fiches seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 25b, elle donne les deux avis. Les exemples d'argent (26b, 27) sont des illustrations, non des avis sur un cas réel.

## Anomalies n° 1384 à 1389

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1384 | 24b | Al-Mawwāq (21611/759) : « وَسَمَّعَ مَنْ يَلِيهِ مَنْ وَرَاءَهُ يُسَلِّمُونَ ». | **Corrigé** d'après al-Wāḍiḥa chez al-Ḥaṭṭāb : « وَمَنْ وَرَاءَهُ ». |
| 1385 | 25 | Mawāhib (569/767) : « فَجَوَابُهُ فِي الْمُدَوَّنَةِ وَلَيْسَ بِصَحِيحٍ ». | **Corrigé** d'après la suite de la phrase : sans le « و ». |
| 1386 | 25b | Al-ʿAdawī (91/472) : « فَالْوَاجِبُ أَنْ يُقَالَ » après « فَإِنْ قِيلَ ». | **Corrigé** d'après le sens : « فَالْجَوَابُ ». |
| 1387 | 25b | ʿUlaysh (21614/477) : « يُكَبِّرُ تَبَعًا ». | **Corrigé** d'après at-Tawḍīḥ : « تِبَاعًا ». |
| 1388 | 26b | Al-Mawwāq (21611/760) : « فِي إقْبَارِهِ إلَّا أَنْ يُوَارَى ». | **Corrigé** d'après le sens : « إلَى أَنْ يُوَارَى ». |
| 1389 | 26b | At-Tawḍīḥ (14442/637) : « فالراهن أحق به ». | **Corrigé** d'après al-Mawwāq et al-Kharashī : « فالمرتهن ». |

Total : 1 389 ; prochain n° = 1390. Non résolus : 51, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p48.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` : 1 864 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 621 | B 1 621 | C 1 621 | D 1 621.
  - Unité 238 (32 questions) : 8 par position ; première réponse : A (la dernière de l'unité 237 était B) ; aucune position répétée de suite ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 569 fiches, erreurs 0, anomalies 0 ; rendu des 40 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Le nouveau fichier est bien chargé par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 239 = sal-01-21-28, -29, -29b, -30, -31 et suite (8 fiches : fin des frais, puis ce que l'on recommande auprès du mourant). Sources : Mawāhib t. 2, p. 218–220 (Shamela 569/768–770) ; al-Dardīr / al-Dasūqī t. 1, p. 413–414 et suite (Shamela 21604/412–414) ; al-Kharashī 91/474–476 ; al-Mawwāq 21611/760 et suite ; ʿUlaysh 21614/478 et suite. À la suite dans `sal-01-p48.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 238)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 27 ✓ (40 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.85 | glossaire-p3.js v2.37 | sal-01-p48.js v48.0
Quiz : A 1 621 | B 1 621 | C 1 621 | D 1 621 ; dernière réponse : A
Anomalies : 1 389 ; prochain n° = 1390 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 239 = sal-01-21-28 et suite (8 fiches), Mawāhib t. 2, p. 218–220 ; al-Dardīr t. 1, p. 413 et suite
Textes attendus : aucun (lecture sur Shamela)
```
