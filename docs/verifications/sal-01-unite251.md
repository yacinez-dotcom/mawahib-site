# Rapport de vérification — unité 251 (2026-12-24) : fin du martyr, corps incomplet, morts mêlés, enfant né sans crier

**Unité :** fiches sal-01-21-91, -91b, -92, -92b, -92c, -92d, -92e, -92f (8 fiches), à la suite dans `sal-01-p51.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 249–250 (Shamela 569, pages 799–800), pour les fiches 91 et 92. Les six autres segments sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 426–427 (Shamela 21604, pages 425–426).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/494–496) ;
- al-Mawwāq (21611/797–799) ;
- ʿUlaysh (21614/508–514) ;
- at-Tawḍīḥ (14442/645–651).

**Fichiers :**
- `data/lecons/sal/sal-01-p51.js` v51.1 (≈ 99 Ko) ;
- `data/glossaire-p3.js` v2.50 (4 termes : « مَغْمُور », « دِرْع », « الْجُلّ », « اِسْتِهْلَال ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.88, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite251\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les huit anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 63 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages : 63 trouvés, dans le livre annoncé.
2. **Attributions** : corrections à la relecture :
   - 92b : la liste des objets laissés ou retirés est rapportée à Ibn al-Qāsim et Muṭarrif, non à Mālik ;
   - 92c : le récit d'Abū ʿUbayda porte sur une tête et des mains ; c'est maintenant dit.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour sept fiches ; **discuté** pour 91b (al-Dardīr et al-Dasūqī se contredisent sur le blessé à mort encore conscient). Les deux avis sont donnés, sans trancher.
   - **Mashhūr** : 91, Ashhab et d'autres (ʿUlaysh parle de « شَاهِدُ الْمَشْهُورِ ») ; 91b, Ibn al-Qāsim (at-Tawḍīḥ) ; 92c, Mālik (at-Tawḍīḥ, d'après al-Māzarī).
   - **Shādh** : 92c, Ibn Ḥabīb (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; il cite Sanad sans se prononcer.
   - **Hukm** : `haram` pour 91 et 92d ; `wajib` pour 91b, 92 et 92e ; `mandub` pour 92b (laisser chaussures et coiffe ; compléter est obligatoire, dit la fiche) ; `makruh` pour 92c et 92f.
4. **Divergences notables** :
   - 92 : ajouter un vêtement au martyr déjà couvert : non (Mālik), ou sans problème (Ashhab, Aṣbagh, Ibn Rushd).
   - 92c : prier sur une partie du corps.
   - 92e : un seul musulman parmi des non-musulmans.
   - 92f : une vie longue sans cri : elle suffit (al-Dardīr), ou non (Ibn Ḥabīb, Yaḥyā ibn ʿUmar).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire. Le glossaire définit « نِيَّة » à propos de la purification ; le sens (l'intention) est le même en 92e.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Les fiches 91 à 92b sont présentées comme des règles du droit classique ; 92d signale que le cas des captifs appartient au passé.

## Anomalies n° 1469 à 1476

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1469 | 91 | Al-Mawwāq (21611/797) : « وَرَشَّحَ ابْنُ رُشْدٍ ». | **Corrigé** d'après al-Dasūqī : « وَرَجَّحَ ». |
| 1470 | 92 | ʿUlaysh (21614/509) : « وَقَالَ أَشْهَبُ وَأَصْبَغُ بِذَلِكَ ». | **Corrigé** : « لَا بَأْسَ » perdu, d'après Mawāhib (569/800). |
| 1471 | 92b | ʿUlaysh (21614/510) : « تَبْقَى بِهِ السِّلَاحُ ». | **Corrigé** d'après al-Kharashī : « يُتَّقَى بِهِ ». |
| 1472 | 92d | Al-Mawwāq (21611/798) : « شَائِبَةَ الْإِسْلَامِ ». | **Corrigé** d'après le matn : « سَابِيهِ الْإِسْلَامَ ». |
| 1473 | 92d | Al-ʿAdawī (91/496) : « يُغَسَّلُ » et « فَلَا يُغَسَّلُ » inversés. | **Corrigé** d'après al-Dardīr et Khalīl. |
| 1474 | 92e | ʿUlaysh (21614/513) : « اخْتَلَطَ مُسْلِمٌ غَيْرُ شَهِيدٍ ». | **Corrigé** : « بِشَهِيدٍ » perdu, d'après al-Dasūqī. |
| 1475 | 92f | At-Tawḍīḥ (14442/651) : « يحيى بن عمران ». | **Corrigé** d'après ʿUlaysh : « ابْنِ عُمَرَ ». |
| 1476 | 92f | ʿUlaysh (21614/514) : « حَتَّى لَمْ يُسْمَعْ ». | **Corrigé** d'après al-Mawwāq et at-Tawḍīḥ : « حَتَّى يُسْمَعَ ». |

Total : 1 476 ; prochain n° = 1477. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p51.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et partie 51) : 1 921 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 725 | B 1 725 | C 1 725 | D 1 725.
  - Unité 251 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 250 était A) ; aucune position répétée de suite ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 673 fiches, erreurs 0, anomalies 0 ; rendu des 144 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 252 = sal-01-21-92g, -93, -93b, -94, -95, -96, -96b, -96c (8 fiches : l'enfant né sans vie, la prière sur une tombe ou un absent, qui dirige la prière). Sources : Mawāhib t. 2, à partir de la p. 250 (Shamela 569/800) ; al-Dardīr / al-Dasūqī t. 1, p. 427–428 (Shamela 21604/426–427) ; al-Kharashī à partir de 91/496 ; al-Mawwāq à partir de 21611/799 ; ʿUlaysh à partir de 21614/514 ; at-Tawḍīḥ 14442/647, 650 et suite. À la suite dans `sal-01-p51.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), option (b) proposée le 2026-12-24.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 251)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 92f ✓ (144 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.88 | glossaire-p3.js v2.50 | sal-01-p51.js v51.1
Quiz : A 1 725 | B 1 725 | C 1 725 | D 1 725 ; dernière réponse : D
Anomalies : 1 476 ; prochain n° = 1477 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 252 = sal-01-21-92g à -96c (8 fiches), Mawāhib t. 2, à partir de la p. 250
Textes attendus : aucun (lecture sur Shamela)
```
