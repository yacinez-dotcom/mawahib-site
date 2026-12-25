# Rapport de vérification — unité 280 (2026-12-25) : l'argent prêté, les conditions de sa zakât

**Unité :** fiches zak-01-04-01, -01b, -02, -03, -04, -05, -06, -07 (8 fiches), dans une nouvelle partie, `zak-01-p6.js`. Début du faṣl zak-01-04.
**Source :** Mawāhib al-Jalīl, t. 2, p. 310–313 (Shamela 569, pages 860–863).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 466–468 (Shamela 21604, pages 465–467).
**Témoins :** al-Kharashī et al-ʿAdawī (91/543–545) ; al-Mawwāq (21611/886–891) ; ʿUlaysh (21614/575–576).

**Fichiers :**
- `data/lecons/zak/zak-01-p6.js` v1.0 (nouveau) ;
- `data/manifeste.js` v1.95 (ajout de `zak-01-p6.js`) ;
- `data/glossaire-p3.js` v2.75 (2 termes : حَوَالَة, اِقْتِضَاء) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite280\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 45 fragments arabes cherchés par empreintes dans les pages lues : 45 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 01b : exemple récrit ;
   - 03 : question 4 précisée, car l'année se compte depuis que l'on possède l'argent, et non depuis le prêt.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour sept fiches ; 07 : al-Dardīr suit Khalīl sans employer le mot, et la fiche le dit.
   - **Mashhūr** : 02 (al-Ḥaṭṭāb) ; 05 (al-Ḥaṭṭāb, pour l'argent perdu).
   - **Hukm** : `wajib` 8.
4. **Divergences notables** :
   - 01 : le prêt fait par un marchand qui vend au fil des jours ;
   - 02 : Ashhab ; et sur quoi prendre la zakât de la somme offerte ;
   - 03 : Ibn Lubāba et Aṣbagh ; al-Mawwāq rapporte l'avis d'Ibn al-Qāsim autrement que al-Ḥaṭṭāb ;
   - 05 : Ibn al-Mawwāz, appuyé par Ibn Rushd ;
   - 07 : ʿAbd al-Wahhāb et al-Māzarī contre Ibn Yūnus.
5. **Calculs** relus : 30 au quarantième : 0,75 ; 40 : 1 ; 60 : 1,5 ; 10 + 14 = 24 : 0,6 ; 8 + 7 + 7 = 22 ; 12 + 13 = 25 : 0,625 ; 12 + 9 = 21 : 0,525 ; 11 + 12 = 23 ; 11 + 15 = 26 ; 8 + 14 = 22.

## Anomalies n° 1644 à 1646

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1644 | 02 | Mawāhib (569/862) : « وَإِنَّمَا وُهِبَ الدَّيْنُ لِلْمَدِينِ ». | **Précisé** : « وَإِنْ », lecture proposée d'après la suite et al-Dardīr. |
| 1645 | 06 | Al-ʿAdawī (91/545) : « رُجُوعُ الْمِلْكِ لَهُمَا ». | **Corrigé** d'après al-Dasūqī (21604/467), même passage : « وَجَمْعُ ». |
| 1646 | 07 | Al-Dasūqī (21604/467) et ʿUlaysh (21614/576) : « الْقَاضِي عِيَاضٍ ». | **Précisé** d'après al-Mawwāq (21611/890–891), qui cite al-Māzarī : le cadi ʿAbd al-Wahhāb. |

Total : 1 646 ; prochain n° = 1647. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p6.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : 2 037 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 922 | B 1 922 | C 1 922 | D 1 922. Unité 280 : 32 questions, 8 par position ; première réponse : B ; dernière : A ; aucune position répétée.
- Contrôle du site : 1 862 fiches, erreurs 0, anomalies 0 ; rendu des 171 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 03 relue à l'écran. La nouvelle partie est bien chargée par le manifeste. (Deux formulations de la fiche 03 retouchées ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 281 = zak-01-04-08, -09, -10, -10b, -10c, -11, -12 (Mawāhib t. 2, p. 313–315 ; Shamela 569/863–865).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 280)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 ✓ | zak-01-04 : 8 fiches sur 21
Données : plan-p3.js v1.13 | manifeste.js v1.95 | glossaire-p3.js v2.75 | zak-01-p1 à -p5 figés | zak-01-p6.js v1.0
Quiz : A 1 922 | B 1 922 | C 1 922 | D 1 922 ; dernière réponse : A
Anomalies : 1 646 ; prochain n° = 1647 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 281 = zak-01-04-08 à -12 (7 fiches), Mawāhib t. 2, p. 313–315
Textes attendus : aucun (lecture sur Shamela)
```
