# Rapport de vérification — unité 239 (2026-12-24) : les funérailles (qui paie ; auprès du mourant)

**Unité :** fiches sal-01-21-28, -29, -29b, -30, -31, -32, -33, -34 (8 fiches), à la suite dans `sal-01-p48.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 218–221 (Shamela 569, pages 768–771). Le segment 29b est absent du « ص » ; en 29, « لَا زَوْجِيَّةٍ » est complété d'après al-Dardīr.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 413–414 (Shamela 21604, pages 412–413).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/474–476) ;
- al-Mawwāq (21611/760–764) ;
- ʿUlaysh (21614/478–481) ;
- at-Tawḍīḥ (14442/620–622, 638–639).

**Fichiers :**
- `data/lecons/sal/sal-01-p48.js` v48.1 (≈ 89 Ko) ;
- `data/glossaire-p3.js` v2.38 (5 termes : « رَجَاء », « مُحْتَضَر », « تَلْقِين », « شَهَادَة », « تَغْمِيض ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.85, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite239\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les sept anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1390 à 1396).
2. **Attributions** : 29, les trois avis sur le mari sont rendus d'après at-Tawḍīḥ (Ibn al-Qāsim ; Mālik dans al-Wāḍiḥa ; Mālik dans al-ʿUtbiyya, ou Saḥnūn d'après ar-Risāla) ; 28, la garde de la tombe est rapportée avec la réserve d'Ibn Ghāzī (« il semble le tenir d'al-Qābisī »).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 29, le mari n'est pas obligé (al-Dasūqī, ʿUlaysh).
   - **Mashhūr** : aucun n'est donné dans les passages.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 30 (bonne opinion d'Allah en tout temps), 34 (fermer les yeux après la mort, contre Bahrām).
   - **Hukm** : `mubah` (28, faute de statut dans le texte), `wajib` (29), `fard` (29b, obligation collective), `mandub` (30 à 34).
4. **Divergences notables** :
   - 29 : le mari doit-il payer pour sa femme ? Trois avis.
   - 31 : se tourner vers la qibla, recommandé ou déconseillé ; place du côté gauche.
   - 32 : réciter le Coran près du mourant.
   - 33 : dire l'attestation près d'un enfant ; la redire après l'enterrement.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « نَفَقَة » et « إِحْدَاد » (absents du glossaire), « فَقِير » et « خَوْف » (autre nuance), définis dans les fiches seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Ton sobre pour 28 et pour les fiches sur le mourant ; 32 précise que la recommandation ne dit rien de la valeur des personnes ; les passages sur l'esclavage sont au passé ; 34 rappelle que le médecin constate le décès.

## Anomalies n° 1390 à 1396

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1390 | 29 | Al-Mawwāq (21611/761) : « إنْ كَانَتْ مُوسِرَةً ». | **Corrigé** d'après at-Tawḍīḥ : « وَإِنْ », même si elle était riche. |
| 1391 | 31 | Al-Dardīr (21604/413) : « تَقْلِيبُهُ ». | **Corrigé** d'après Mawāhib, al-Kharashī et ʿUlaysh : « تَقْبِيلُهُ ». |
| 1392 | 31 | Al-Mawwāq (21611/762) : « إحْدَادٍ نَظِيرِهِ ». | **Corrigé** d'après at-Tawḍīḥ : « إحْدَادِ نَظَرِهِ ». |
| 1393 | 32 | Al-Dasūqī (21604/413) : « لِدَفْعِ الْتِفَاتَاتٍ ». | **Corrigé** d'après la même page et ʿUlaysh : « الْفَتَّانَاتِ ». |
| 1394 | 33 | Al-Kharashī (91/476) : « أَنْ لَا يُلَقِّنَهُ غَيْرُ وَارِثِهِ », sens renversé. | **Corrigé** d'après Zarrūq chez al-Ḥaṭṭāb : sans « لَا ». |
| 1395 | 34 | At-Tawḍīḥ (14442/622) : « وعلى وفاة رسول الله ». | **Corrigé** d'après al-Ḥaṭṭāb : « وَعَلَى مِلَّةِ ». |
| 1396 | 34 | Mawāhib (569/771) : « وَانْحَدَرَ بَصَرُهُ ». | **Corrigé** d'après al-Kharashī : « إحْدَادُ بَصَرِهِ ». |

Total : 1 396 ; prochain n° = 1397. Non résolus : 51, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p48.js, glossaire-p3.js : OK.
- `verif.js` : 1 869 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 629 | B 1 629 | C 1 629 | D 1 629.
  - Unité 239 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 238 était A) ; aucune position répétée de suite ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 577 fiches, erreurs 0, anomalies 0 ; rendu des 48 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 240 = sal-01-21-35, -35b, -36, -37, -38, -39 et suite (8 fiches : après la mort, puis les gestes recommandés pour le lavage). Sources : Mawāhib t. 2, p. 221–223 et suite (Shamela 569/771 et suite) ; al-Dardīr / al-Dasūqī t. 1, p. 414–415 et suite (Shamela 21604/413 et suite) ; al-Kharashī 91/476 et suite ; al-Mawwāq 21611/764 et suite ; ʿUlaysh 21614/481 et suite. À la suite dans `sal-01-p48.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 239)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 34 ✓ (48 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.85 | glossaire-p3.js v2.38 | sal-01-p48.js v48.1
Quiz : A 1 629 | B 1 629 | C 1 629 | D 1 629 ; dernière réponse : D
Anomalies : 1 396 ; prochain n° = 1397 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 240 = sal-01-21-35 et suite (8 fiches), Mawāhib t. 2, p. 221 et suite ; al-Dardīr t. 1, p. 414 et suite
Textes attendus : aucun (lecture sur Shamela)
```
