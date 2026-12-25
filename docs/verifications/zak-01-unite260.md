# Rapport de vérification — unité 260 (2026-12-25) : les troupeaux échangés, vendus ou rendus

**Unité :** fiches zak-01-01-24, -25, -26, -27, -28, -29, -29b (7 fiches), dans un nouveau fichier, `zak-01-p2.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 264–266 (Shamela 569, pages 814–816). Le segment 29b est absent du « ص » : il repose sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 437–439 (Shamela 21604, pages 436–438).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/507–510) ;
- al-Mawwāq (21611/822–825) ;
- ʿUlaysh (21614/536–538) ;
- at-Tawḍīḥ (14442/788–793).

**Fichiers :**
- `data/lecons/zak/zak-01-p2.js` v1.0 (nouveau, ≈ 41 Ko ; `zak-01-p1.js` est figé à v1.3) ;
- `data/manifeste.js` v1.91 (ajout de ce fichier) ;
- `data/glossaire-p3.js` v2.58 (5 termes : « إِبْدَال », « فَلَس », « مَاشِيَةُ التِّجَارَةِ », « اِسْتِهْلَاك », « قِنْيَة ») ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite260\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les trois anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 45 fragments arabes cherchés par programme dans les pages lues : 45 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 26 : l'exemple des vingt buffles était prêté à al-Ḥaṭṭāb ; il vient d'at-Tawḍīḥ ;
   - 27 : ajout de la préférence de Saḥnūn et de l'accord d'al-ʿAdawī avec al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour six fiches ; 27 : **partagé** pour les bêtes reçues en réparation (al-Dasūqī : l'autre avis est égal ou plus fort).
   - **Mashhūr** : 24 (la zakât du troupeau cédé), 26 (bêtes de même espèce), 29 (autre espèce), 29b (argent, puis bêtes), tous par at-Tawḍīḥ.
   - **Rājiḥ** : 24, l'échange peu avant la fin de l'année (« الْأَرْجَحِ » : Ibn Yūnus).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 25, seul l'avis de la règle est énoncé tel quel ; l'autre est une déduction.
   - **Hukm** : `wajib` pour les sept.
4. **Divergences notables** :
   - 24 : Ibn al-Kātib ne voit pas de fuite avant la fin de l'année.
   - 26, 28 : Ashhab recommence l'année quand on vend contre de l'argent.
   - 27 : deux réponses d'Ibn al-Qāsim ; deux manières de les rapporter.
   - 29b : annulation à l'amiable : Ibn al-Qāsim contre Mālik et ses autres élèves, d'après Ibn Ḥabīb.
5. **Calculs** : les durées des exemples et des quiz ont été relues une à une.
6. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1536 à 1538

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1536 | 25 | Al-Mawwāq (21611/822) : « فَالزَّكَاةُ مُبْتَدَأَةٌ ». | **Corrigé** d'après Mawāhib (569/814) : « مُبَدَّأَةٌ ». |
| 1537 | 26 | Mawāhib (569/815) : « إنْ لَمْ يَكُنْ تَرَكَ رِقَابَهَا ». | **Corrigé** d'après la suite de la phrase et al-Dasūqī : « زَكَّى رِقَابَهَا ». |
| 1538 | 28 | Al-Mawwāq (21611/824) : « لِتَمَامِ حَوْلٍ لَا يَوْمَ زَكَّى الرِّقَابَ ». | **Corrigé** d'après la phrase suivante (Ibn al-Mawwāz) : « مِنْ يَوْمِ ». |

Relevés chez les témoins, sans effet et non numérotés : at-Tawḍīḥ (14442/789), « المقر بها » où l'on attend « المفر بها », et (14442/790), « يتم » où l'on attend « يتهم » ; al-Mawwāq (21611/823), phrase coupée sur la faillite, « مُدِيرُ قَوْمِهَا » où l'on attend « مُدِيرٌ قَوَّمَهَا » ; al-Kharashī (91/509), « وَالْمُؤَلِّفُ قَالَ: وَبِلَوْ » (mots manquants).

Total : 1 538 ; prochain n° = 1539. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p1.js, zak-01-p2.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et fiches de la zakât) : 1 978 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 787 | B 1 787 | C 1 787 | D 1 787.
  - Unité 260 (28 questions) : 7 par position ; première réponse : C (la dernière de l'unité 259 était A) ; dernière réponse : C.
- `controle_site.py` : données de tout le site : 1 733 fiches, erreurs 0, anomalies 0 ; rendu des 39 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 27 relue à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 261 = zak-01-01-30, -31, -32, -33, -34, -35, -36, -37 (8 fiches : les troupeaux mis en commun). Sources : Mawāhib t. 2, p. 266–267 (Shamela 569/816–817) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 439 (21604/438) ; al-Kharashī à partir de 91/510 ; al-Mawwāq à partir de 21611/825 ; ʿUlaysh à partir de 21614/538 ; at-Tawḍīḥ après 14442/793. À la suite dans `zak-01-p2.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 260)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 29b ✓ (39 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.91 | glossaire-p3.js v2.58 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.0
Quiz : A 1 787 | B 1 787 | C 1 787 | D 1 787 ; dernière réponse : C
Anomalies : 1 538 ; prochain n° = 1539 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 261 = zak-01-01-30 à -37 (8 fiches), Mawāhib t. 2, p. 266–267
Textes attendus : aucun (lecture sur Shamela)
```
