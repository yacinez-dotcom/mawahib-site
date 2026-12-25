# Rapport de vérification — unité 278 (2026-12-25) : la laine, la récolte cultivée pour le commerce ; synthèse et audit de fin de faṣl

**Unité :** fiches zak-01-03-35, -35b, -35c, -36, -37 (5 fiches) et fiche de synthèse zak-01-03-syn (tableau des 53 règles, quiz de 8 questions), à la suite dans `zak-01-p5.js`. **Le faṣl zak-01-03 (la zakât de l'or, de l'argent et de ce qu'ils rapportent) est terminé.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 306–310 (Shamela 569, pages 856–860). Le segment 35c est absent du « ص ». Synthèse : les 53 fiches du faṣl, aucun texte nouveau.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 465–466 (Shamela 21604, pages 464–465).
**Témoins :** al-Kharashī et al-ʿAdawī (91/542–543) ; al-Mawwāq (21611/884–885) ; ʿUlaysh (21614/573–575).

**Fichiers :**
- `data/lecons/zak/zak-01-p5.js` v1.4 ;
- `data/glossaire-p3.js` v2.74 (1 terme : بَذْر) ;
- `data/plan-p3.js` v1.12 (deux commentaires, voir l'audit) ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite278\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit de fin de faṣl
- **Plan et fiches** : 53 segments, 53 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi vers une fiche absente. Termes identiques au glossaire (0 écart).
- **Correction du plan** : 35b y était noté « absent du ص » ; il s'y trouve (569/859), avec une parenthèse mal imprimée. Le faṣl a donc 40 lemmes et 12 segments sans « ص ». Aucune fiche n'est touchée.
- **Anomalies du faṣl** : n° 1603 à 1635, toutes signalées dans les fiches.
- **Alertes en attente** : les 8 restent ouvertes ; aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 45, `mubah` 7, `fard` 1.
- **Quiz du faṣl** : 220 questions, aucune position de réponse répétée deux fois de suite.

## Contrôles
1. **Traçabilité** : 27 fragments arabes cherchés par empreintes dans les pages lues : 27 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 35b : l'avis sur la terre achetée est rendu plus sobrement ;
   - 37 : citation de ʿUlaysh remise avec les parenthèses du matn.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 35, 35b, 36 (contre le sens apparent de Khalīl) et 37 (pour la seule terre louée) ; non tranché en 35c.
   - **Hukm** : `wajib` 5.
4. **Divergences notables** :
   - 35 : Ibn al-Qāsim contre Ashhab ;
   - 35c : Ibn Yūnus et la plupart des savants de Kairouan contre Abū ʿImrān ;
   - 36 : al-Ḥaṭṭāb et al-Dardīr corrigent la phrase de Khalīl, al-ʿAdawī la défend ;
   - 37 : al-Kharashī étend la règle aux fruits fécondés ; al-Dardīr et ʿUlaysh, non.
5. **Calculs** relus : 26 au quarantième : 0,65 ; 400 au dixième : 40 ; 30 : 0,75 ; 800 au dixième : 80 ; 30 − 25 = 5.
6. **Synthèse** : chaque réponse du quiz comparée à la règle pratique de la fiche citée.

## Anomalie n° 1635

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1635 | 35c | Al-Dardīr (21604/465) : « لِقُوَّتِهِ » ; ʿUlaysh (21614/574) : « مِنْ قَوْلِهِ ». | **Corrigé** d'après al-Dasūqī et al-Kharashī (91/543) : « قُوتِهِ ». |

Total : 1 635 ; prochain n° = 1636. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p5.js, glossaire-p3.js : OK. `verif.js` : 2 035 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 914 | B 1 914 | C 1 914 | D 1 914. Unité 278 : 28 questions (synthèse comprise), 7 par position ; première réponse : B ; dernière : A ; aucune position répétée.
- Contrôle du site : 1 854 fiches, erreurs 0, anomalies 0 ; rendu des 163 pages de la zakât (160 fiches et 3 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Synthèse relue à l'écran. (En-tête du fichier complété ensuite ; syntaxe et gabarit revérifiés.)

## Verdict
5 fiches `verifie`, synthèse faite. Faṣl zak-01-03 terminé.

## Suite
Prochaine unité : 279 = squelette du faṣl zak-01-04 (la zakât de l'argent prêté). Source : Mawāhib t. 2, p. 310–318 (Shamela 569/860–868), 16 lemmes du « ص » ; al-Dardīr t. 1, p. 466–472 (21604/465–471) ; premier segment : « وَإِنَّمَا يُزَكَّى دَيْنٌ ».
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 278)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 ✓ (53 fiches et synthèse) | zak-01-04 : squelette à faire
Données : plan-p3.js v1.12 | manifeste.js v1.94 | glossaire-p3.js v2.74 | zak-01-p1 à -p4 figés | zak-01-p5.js v1.4
Quiz : A 1 914 | B 1 914 | C 1 914 | D 1 914 ; dernière réponse : A
Anomalies : 1 635 ; prochain n° = 1636 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 279 = squelette de zak-01-04 (l'argent prêté), Mawāhib t. 2, p. 310–318
Textes attendus : aucun (lecture sur Shamela)
```
