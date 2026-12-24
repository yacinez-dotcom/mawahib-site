# Rapport de vérification — unité 242 (2026-12-24) : les funérailles (après le lavage ; le linceul)

**Unité :** fiches sal-01-21-46, -46b, -47, -47b, -48, -49, -50, -51 (8 fiches), dans un nouveau fichier `sal-01-p49.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 223–225 (Shamela 569, pages 773–775). Les segments 46b et 47b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 416–417 (Shamela 21604, pages 415–416).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/475, 478–480) ;
- al-Mawwāq (21611/760, 767–770) ;
- ʿUlaysh (21614/483–485) ;
- at-Tawḍīḥ (14442/628–629, 634–635, 637, 639).

**Fichiers :**
- `data/lecons/sal/sal-01-p49.js` v49.0 (nouveau, ≈ 41 Ko) ;
- `data/manifeste.js` v1.86 (ajout de p49) ;
- `data/glossaire-p3.js` v2.41 (3 termes : « تَجْمِير », « بَخُور », « وَصِيَّة ») ;
- inchangés : plan-p3.js v1.6, sal-01-p48.js v48.3 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite242\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les trois anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1407 à 1409).
2. **Attributions** : 46b, trois positions de Mālik sont distinguées (an-Nawādir, al-Wāḍiḥa, la version d'Ibn al-Qāsim) ; 49, la lecture par la qualité est d'al-Ujhūrī, celle par le nombre d'al-Laqānī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 46, 46b, 47, 47b, 48, 50 et 51. En 49, discuté : al-Dardīr et al-Kharashī suivent al-Laqānī ; al-Bannānī retient al-Ujhūrī.
   - **Rājiḥ** : 46 (le linge reste pur : al-ʿAdawī), 50 (couvrir tout le corps : al-Majmūʿ, par al-Dasūqī et ʿUlaysh).
   - **Mashhūr** : aucun ; en 50, al-Ujhūrī et al-Kharashī contestent que l'un des deux avis ait été déclaré tel.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 47 (pourquoi le coton ; « تَجْمِير » et non « تَخْمِير »), 51 (l'impair à partir de trois).
   - **Hukm** : `mandub` (46 à 49, 51), `wajib` (50).
4. **Divergences notables** :
   - 46b : se laver après, recommandé, non demandé ou obligatoire.
   - 49 : le juge peut-il imposer trois étoffes ?
   - 50 : couvrir tout le corps ou l'intimité seulement (pour l'homme).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « تَنْشِيف » (autre emploi), « غَاسِل » et « تَكْفِين », définis dans les fiches seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 50, elle donne les deux avis et dit lequel est le plus fort. L'exemple d'argent (49) est une illustration, non un avis sur un cas réel.

## Anomalies n° 1407 à 1409

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1407 | 47 | Mawāhib (569/775) : « وَقَدْ أَجْمَرْت ثِيَابَهُ بَعْدَ ذَلِكَ وَتُرِكَ ». | **Corrigé** d'après la suite (« وَإِنْ أَجْمَرْتهَا شَفْعًا ») : « وِتْرًا », un nombre impair. |
| 1408 | 49 | Al-Mawwāq (21611/769–770), deux fois : « ثَلَاثَةِ أَبْوَابٍ ». | **Corrigé** d'après la même page : « ثَلَاثَةِ أَثْوَابٍ ». |
| 1409 | 51 | ʿUlaysh (21614/485) : « أَنْ يُجَاوِزَ السِّتَّةَ ». | **Corrigé** d'après al-Dasūqī et al-Kharashī : « السَّبْعَةَ ». |

Total : 1 409 ; prochain n° = 1410. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p49.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` : 1 877 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 653 | B 1 653 | C 1 653 | D 1 653.
  - Unité 242 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 241 était A) ; aucune position répétée de suite ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 601 fiches, erreurs 0, anomalies 0 ; rendu des 72 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Le nouveau fichier est bien chargé par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 243 = sal-01-21-51b, -52, -53, -54, -54b et suite (8 fiches : la composition du linceul, le parfum, puis le convoi). Sources : Mawāhib t. 2, p. 225–227 et suite (Shamela 569/775 et suite) ; al-Dardīr / al-Dasūqī t. 1, p. 417–418 et suite (Shamela 21604/416 et suite) ; al-Kharashī 91/480 et suite ; al-Mawwāq 21611/770 et suite ; ʿUlaysh 21614/485 et suite ; at-Tawḍīḥ 14442/640 et suite. À la suite dans `sal-01-p49.js`. À relever en 52 : Mawāhib (569/775) annonce cinq pièces pour l'homme et n'en cite que quatre (al-ʿUmda).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 242)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 51 ✓ (72 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.86 | glossaire-p3.js v2.41 | sal-01-p49.js v49.0
Quiz : A 1 653 | B 1 653 | C 1 653 | D 1 653 ; dernière réponse : D
Anomalies : 1 409 ; prochain n° = 1410 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 243 = sal-01-21-51b et suite (8 fiches), Mawāhib t. 2, p. 225 et suite ; al-Dardīr t. 1, p. 417 et suite
Textes attendus : aucun (lecture sur Shamela)
```
