# Rapport de vérification — unité 257 (2026-12-25) : la zakât des chameaux à partir de vingt-cinq

**Unité :** fiches zak-01-01-07b, -08, -09, -09b, -10, -11, -12, -12b (8 fiches), à la suite dans `zak-01-p1.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 258–260 (Shamela 569, pages 808–810). Les segments 07b, 09b et 12b sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 433–434 (Shamela 21604, pages 432–433).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/504–505) ;
- al-Mawwāq (21611/812–815) ;
- ʿUlaysh (21614/528–532) ;
- at-Tawḍīḥ (14442/770–774).

**Fichiers :**
- `data/lecons/zak/zak-01-p1.js` v1.1 (≈ 95 Ko) ;
- `data/glossaire-p3.js` v2.55 (8 termes : « بِنْتُ مَخَاضٍ », « حُوَار », « اِبْنُ لَبُونٍ », « بِنْتُ لَبُونٍ », « حِقّ », « حِقَّة », « جَذَعَةُ الْإِبِلِ », « كَرَائِمُ الْأَمْوَالِ ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite257\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les six anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : 60 fragments arabes cherchés par programme dans les pages lues. 59 sont trouvés ; le dernier, « كَثَلَاثِمِائَةٍ وَخَمْسِينَ » (12), est une lecture proposée, signalée en alerte (n° 1524). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Attributions** : corrections à la relecture : trois noms d'auteurs retirés ou ramenés à ce que porte le texte (09 : l'ouvrage, adh-Dhakhīra ; 12 : ʿAbd al-Wahhāb ; 12b : l'ouvrage, at-Tanbīhāt).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 10, le choix au collecteur ; 12, de même à deux cents ; 09b, la compensation en argent n'est pas permise, mais compte une fois faite.
   - **Rājiḥ** : 08, ni l'un ni l'autre dans le troupeau : le collecteur accepte le mâle s'il y voit un avantage (al-ʿAdawī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 10, le collecteur choisit selon l'intérêt des pauvres.
   - **Hukm** : `wajib` pour les huit ; nature `shart` pour 12b (l'âge).
4. **Divergences notables** :
   - 08 : les deux bêtes existent, et l'on préfère le mâle d'un commun accord : permis (Ibn al-Qāsim), interdit (Ashhab).
   - 10 : de 121 à 129 : choix, trois chamelles de deux ans, ou deux de trois ans.
   - 11 : une seule solution dans le troupeau : elle s'impose, ou le choix demeure (Ibn al-Mawwāz).
   - 12 : à deux cents, qui choisit : trois avis.
5. **Calculs** : les paliers cités ont été recalculés ; la méthode de division par quarante donne un partage exact pour chaque dizaine de 130 à 400.
6. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire.
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1520 à 1525

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1520 | 08 | Mawāhib (569/809) : Ibn al-Qāsim « فِي الْمَوَّازِيَّةِ ». | **Corrigé** d'après at-Tawḍīḥ (14442/772) : « في المدونة ». |
| 1521 | 09 | Mawāhib (569/809) : liaison manquante avant « ابْنُ اللَّبُونِ عَنْ بِنْتِ الْمَخَاضِ ». | **Corrigé** d'après al-Dasūqī (sens). |
| 1522 | 09 | Mawāhib (569/809) : « إنْ لَمْ تُوجَدْ عِنْدَهُ حِقَّةٌ ». | **Corrigé** d'après al-Dardīr : « حِقٌّ ». |
| 1523 | 12 | Mawāhib (569/810) et al-Dasūqī (21604/433) : « وَإِنْ كَانَ أَرْبَعِينَ ». | **Corrigé** d'après le sens et ʿUlaysh (21614/530) : « رُبُعَيْنِ ». |
| 1524 | 12 | Mawāhib (569/810) : « لِثَلَاثِمِائَةٍ وَخَمْسِينَ ». | **Corrigé** d'après le sens : « كَثَلَاثِمِائَةٍ » ; lecture proposée. |
| 1525 | 12b | Note du Mukhtaṣar seul (11355/75) : ḥiqqa quatre ans, jadhaʿa cinq. | **Corrigé** d'après al-Dardīr, al-Kharashī et ʿUlaysh : trois et quatre ans révolus. |

Relevés chez les témoins, sans effet sur les fiches et non numérotés : ʿUlaysh (21614/529), « فِي اللَّبُونِ » sans « ابْنِ » ; al-Mawwāq (21611/815), membre de phrase répété ; at-Tawḍīḥ (14442/772), choix du propriétaire quand un seul âge existe.

Total : 1 525 ; prochain n° = 1526. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p1.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et zak-01-p1.js) : 1 961 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 764 | B 1 764 | C 1 764 | D 1 764.
  - Unité 257 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 256 était B) ; dernière réponse : A.
- `controle_site.py` : données de tout le site : 1 710 fiches, erreurs 0, anomalies 0 ; rendu des 16 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 09 relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 258 = zak-01-01-13 à -18c (8 fiches : 13, 14, 15, 16, 17, 18, 18b, 18c ; les bovins, puis les moutons). Sources à partir de Mawāhib t. 2, p. 260 (Shamela 569/810) et d'al-Dardīr / al-Dasūqī t. 1, p. 434 (21604/433). À la suite dans `zak-01-p1.js` (attention à la limite de 200 Ko).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 257)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 12b ✓ (16 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.90 | glossaire-p3.js v2.55 | zak-01-p1.js v1.1
Quiz : A 1 764 | B 1 764 | C 1 764 | D 1 764 ; dernière réponse : A
Anomalies : 1 525 ; prochain n° = 1526 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 258 = zak-01-01-13 à -18c (8 fiches), Mawāhib à partir du t. 2, p. 260
Textes attendus : aucun (lecture sur Shamela)
```
