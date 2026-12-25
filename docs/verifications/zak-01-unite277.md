# Rapport de vérification — unité 277 (2026-12-25) : deux sommes devenues trop petites, puis ce que rapportent les marchandises

**Unité :** fiches zak-01-03-30, -30b, -30c, -31, -32, -33, -33b, -34 (8 fiches), à la suite dans `zak-01-p5.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 304–309 (Shamela 569, pages 854–859). Le segment 33b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 464–465 (Shamela 21604, pages 463–464).
**Témoins :** al-Kharashī et al-ʿAdawī (91/540–542) ; al-Mawwāq (21611/880–884) ; ʿUlaysh (21614/571–574).

**Fichiers :**
- `data/lecons/zak/zak-01-p5.js` v1.3 ;
- `data/glossaire-p3.js` v2.73 (2 termes : كِتَابَة, تَأْبِير) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite277\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 45 fragments arabes cherchés par empreintes dans les pages lues : 43 trouvés ; 2 vérifiés par lecture :
   - « (وَ) تَبْقَى (الثَّانِيَةُ… » (30b, al-Dardīr, 21604/463) : ponctuation du matn rétablie dans la citation ;
   - « وَإِنْ بَاعَ الثَّمَرَةَ فَهِيَ فَائِدَةٌ… » (33b, al-Mawwāq, 21611/883).
   Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; contraire à la lettre de Khalīl en 34, où la règle pratique suit le muʿtamad.
   - **Mashhūr** : 31, 32, 33, 33b. **Avis isolé (shādh)** : 33b, d'après Ibn ʿAbd as-Salām.
   - **Hukm** : `wajib` 7 ; `mubah` 1 (31 : rien n'est dû).
3. **Divergences notables** :
   - 30c : de quel oubli parle Khalīl (al-Ḥaṭṭāb ; al-Dardīr et al-Dasūqī) ;
   - 31 : Ibn al-Qāsim contre Ashhab ; deux lectures du cas chez les commentateurs ;
   - 32 : transmission de Ziyād ;
   - 34 : ʿAbd al-Ḥaqq et Khalīl contre Ibn Muḥriz, al-Dardīr, al-Dasūqī et ʿUlaysh.
4. **Calculs** relus : 6 et 3, gain 12 : 8 et 4, soit 14 et 7 (21) ; 8 et 4, gain 9 : 6 et 3 ; 6 + 4 + 11 = 21, dont 17 et 4 ; 5 + 5 + 10 = 20 ; 12 + 9 = 21 ; 20 au quarantième : 0,5.

## Anomalies n° 1632 à 1634

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1632 | 30 | Al-Dardīr (21604/463) : « كَضَرُورَةِ الْمُحَرَّمِيَّةِ خَمْسَةً ». | **Corrigé** d'après al-Kharashī (91/540) : « كَصَيْرُورَةِ ». |
| 1633 | 31 | Al-Kharashī (91/541) : « لِانْتِفَاءِ حَوْلِ الثَّانِيَةِ ». | **Précisé** : « الْأُولَى », proposé par al-ʿAdawī ; ʿUlaysh le dit aussi (21614/573). |
| 1634 | 33b | Al-Mawwāq (21611/883) : « فَلْيَتْرُكْ ثَمَنَهُ ». | **Précisé** : « فَلْيُزَكِّ », lecture proposée d'après la suite ; même altération qu'au n° 1625. |

Total : 1 634 ; prochain n° = 1635. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p5.js, glossaire-p3.js : OK. `verif.js` : 2 034 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 907 | B 1 907 | C 1 907 | D 1 907. Unité 277 : 32 questions, 8 par position ; première et dernière réponses : C ; aucune position répétée.
- Contrôle du site : 1 849 fiches, erreurs 0, anomalies 0 ; rendu des 157 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 33b relue à l'écran. (Ponctuation d'une citation en 30b rétablie ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 278 = zak-01-03-35, -35b, -35c, -36, -37 (laine, récolte pour le commerce ; Mawāhib t. 2, p. 309–310 ; Shamela 569/859–860), synthèse et audit de fin de faṣl.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 277)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 48 fiches sur 53
Données : plan-p3.js v1.11 | manifeste.js v1.94 | glossaire-p3.js v2.73 | zak-01-p1 à -p4 figés | zak-01-p5.js v1.3
Quiz : A 1 907 | B 1 907 | C 1 907 | D 1 907 ; dernière réponse : C
Anomalies : 1 634 ; prochain n° = 1635 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 278 = zak-01-03-35 à -37, synthèse et audit du faṣl, Mawāhib t. 2, p. 309–310
Textes attendus : aucun (lecture sur Shamela)
```
