# Rapport de vérification — unité 275 (2026-12-25) : les bijoux dispensés, et ceux qui ne le sont pas

**Unité :** fiches zak-01-03-18b, -19, -20, -20b, -21, -22, -22b, -23 (8 fiches), à la suite dans `zak-01-p5.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 299–301 (Shamela 569, pages 849–851). Les segments 18b, 20b et 22b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 460–461 (Shamela 21604, pages 459–460).
**Témoins :** al-Kharashī et al-ʿAdawī (91/536–537) ; al-Mawwāq (21611/871–874) ; ʿUlaysh (21614/568–569) ; Ibn ʿArafa (16968/409–410).

**Fichiers :**
- `data/lecons/zak/zak-01-p5.js` v1.1 ;
- `data/glossaire-p3.js` v2.71 (5 termes : كِرَاء, عَاقِبَة, صَدَاق, تِجَارَة, تَرْصِيع) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite275\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 43 fragments arabes cherchés par empreintes dans les pages lues : 42 trouvés ; 1 vérifié par lecture (« فَتَجِبُ الزَّكَاةُ عِنْدَ مَالِكٍ… », 569/850, collé au « ص » suivant). La citation d'al-Dardīr en 20b est à cheval sur deux pages (21604/459–460) : relue, et retrouvée mot pour mot chez ʿUlaysh. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 19 : la réponse d'al-Bunānī à ar-Ramāṣī est rendue plus exactement.
   - 20 : « la zakât ne rend pas l'objet permis » est signalé en alerte comme une précision de notre part.
   - 22 : le départ de l'année au jour de l'intention est rendu à al-Kharashī seul.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 18b, 20, 20b, 21, 22b et 23 ; confirmé en partie pour 19 (non tranché pour l'homme qui loue des bijoux de femme) et 22 (non tranché pour le bijou personnel destiné ensuite au commerce).
   - **Mashhūr** : 19 (al-Bājī), 20b, 21, 23.
   - **Hukm** : `mubah` 2 (18b, 19 : rien n'est dû) ; `wajib` 6.
4. **Divergences notables** :
   - 19 : ar-Ramāṣī, al-Dardīr et al-ʿAdawī contre al-Bājī, al-Kharashī et al-Bunānī ;
   - 20 : bijoux d'un petit garçon ; ornements des mosquées ;
   - 21 : Mālik et Ibn al-Qāsim contre Ashhab ;
   - 22 : al-Kharashī contre al-Bunānī.
5. **Calculs** relus : 5 + 15 = 20, au quarantième : 0,5 ; 28 : 0,7 ; 40 : 1 ; 30 : 0,75 ; 12 + 10 = 22 ; partage d'al-ʿAdawī : 20 sur 80, un quart de 100 : 25.

## Anomalies n° 1627 et 1628

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1627 | 20b | ʿUlaysh (21614/568) : « مُعَدًّى ». | **Corrigé** d'après son propre matn et al-Dardīr : « مُعَدًّا ». |
| 1628 | 21 | Al-Mawwāq (21611/872) : « مِمَّنْ لَا يَجُوزُ لَهَا اتِّخَاذُهُ ». | **Précisé** : sans « لَا », lecture proposée d'après le raisonnement. |

Total : 1 628 ; prochain n° = 1629. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p5.js, glossaire-p3.js : OK. `verif.js` : 2 029 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 891 | B 1 891 | C 1 891 | D 1 891. Unité 275 : 32 questions, 8 par position ; première et dernière réponses : C ; aucune position répétée.
- Contrôle du site : 1 833 fiches, erreurs 0, anomalies 0 ; rendu des 141 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 19 relue à l'écran.

## Verdict
8 fiches `verifie`. En 19 et 22, le point non tranché est dit dans la fiche.

## Suite
Prochaine unité : 276 = zak-01-03-24 et suivantes (le gain, puis l'argent nouveau ; à partir de Mawāhib t. 2, p. 301 ; Shamela 569/851).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 275)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 32 fiches sur 53
Données : plan-p3.js v1.11 | manifeste.js v1.94 | glossaire-p3.js v2.71 | zak-01-p1 à -p4 figés | zak-01-p5.js v1.1
Quiz : A 1 891 | B 1 891 | C 1 891 | D 1 891 ; dernière réponse : C
Anomalies : 1 628 ; prochain n° = 1629 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 276 = zak-01-03-24 et suivantes (le gain), Mawāhib t. 2, p. 301 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
