# Rapport de vérification — unité 230 (2026-12-24) : la prière pour la pluie (invocation, manteau retourné, jeûne, aumône, repentir)

**Unité :** fiches sal-01-20-07, -08, -09, -09b, -09c, -09d, -10, -10b (8 fiches), à la suite dans `sal-01-p46.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 207 (Shamela 569, page 757) : lemmes 07, 08, 09 et 10. Les segments 09b, 09c, 09d et 10b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 406–407 (Shamela 21604, pages 405–406).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/465–466) ;
- al-Mawwāq (21611/743–745) ;
- ʿUlaysh (21614/464–465) ;
- at-Tawḍīḥ (14442/592–594).

**Fichiers :**
- `data/lecons/sal/sal-01-p46.js` v46.3 ;
- `data/glossaire-p3.js` v2.32 (4 termes : « تَحْوِيلُ الرِّدَاءِ », « تَفَاؤُل », « تَوْبَة », « تَبِعَة ») ;
- inchangés : plan-p3.js v1.3, manifeste.js v1.83, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite230\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées ou précisées. L'audit de fin de faṣl est prévu à l'unité 231.

## Contrôles
1. **Traçabilité** : les fragments arabes des fiches ont été cherchés, sans voyelles, dans les pages des six ouvrages ; tous sont trouvés, et le livre annoncé est le bon.
2. **Attributions** : 10b, l'avis de commander le jeûne, prêté à Mālik par al-Kharashī, n'est pas repris comme sien (n° 1354).
3. **Statuts** :
   - **Muʿtamad** : confirmé, avec deux réserves : 09d (jeûner ou non le jour même) n'est pas tranché ; 10b (l'imam commande-t-il le jeûne ?) oppose al-Dardīr et al-Dasūqī. La fiche 10b suit al-Dasūqī, al-Bannānī et ʿUlaysh, et donne l'autre position.
   - **Mashhūr** : 08, 09, 09b, 09c (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 08, sa lecture de « ثُمَّ ».
   - **Hukm** : `mandub` pour les huit fiches. En 08, 09 et 09b, les textes ne nomment pas de statut ; les alertes le disent.
4. **Divergences notables** :
   - 07 : voix, durée et mains pendant l'invocation.
   - 08 : le manteau avant l'invocation, contre l'apparence du texte de Khalīl.
   - 09d et 10b : le jeûne (voir ci-dessus).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « تَنْكِيس » (09) : le glossaire le définit pour les ablutions ; la fiche donne le sens propre au manteau.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Correction du rapport de l'unité 228
Ce rapport disait, pour 10b, que l'imam commande le jeûne et l'aumône selon l'avis retenu. C'est la position d'al-Dardīr ; al-Dasūqī (21604/405) conclut : l'aumône oui, le jeûne non.

## Anomalies n° 1351 à 1354

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1351 | 09b | Al-Mawwāq (21611/744) s'étonne que Khalīl ne parle pas des fidèles. | **Précisé** : la phrase est chez al-Dardīr, al-Kharashī et ʿUlaysh ; elle manquait sans doute dans son exemplaire. |
| 1352 | 09b | ʿUlaysh (21614/465) : « حَالَ كَوْنِهِمَا قُعُودًا ». | **Corrigé** par le sens : « كَوْنِهِمْ ». |
| 1353 | 09d | Al-Dasūqī (21604/405) cite « لِلتَّقْوَى ». | **Corrigé** d'après al-Dardīr, al-Kharashī et ʿUlaysh : « لِلتَّقَوِّي ». |
| 1354 | 10b | Al-Kharashī prête à Mālik l'avis de commander le jeûne ; al-Mawwāq rapporte le contraire. Al-Bannānī dit Ibn Ḥabīb seul ; at-Tawḍīḥ nomme aussi Ibn al-Mājishūn. | **Précisé** dans la fiche. |

Total : 1 354 ; prochain n° = 1355. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p46.js, glossaire-p3.js : OK.
- `verif.js` : 1 849 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 577 | B 1 577 | C 1 577 | D 1 577.
  - Unité 230 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 229 était C) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 527 fiches, erreurs 0, anomalies 0 ; rendu des 16 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 231 = sal-01-20-11 et -11b (2 fiches), synthèse sal-01-20-syn et audit de fin de faṣl. Sources : Mawāhib t. 2, p. 205 et 207 (Shamela 569/755, 757) ; al-Dardīr / al-Dasūqī t. 1, p. 407 (Shamela 21604/406) ; al-Kharashī 91/466 et suite ; al-Mawwāq 21611/740, 745 ; ʿUlaysh à partir de 21614/466 ; at-Tawḍīḥ 14442/592, 594. À la suite dans `sal-01-p46.js`. Puis unité 232 : squelette du faṣl sal-01-21 (le lavage du défunt).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 230)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -19 ✓ | sal-01-20 : 01 à 10b ✓ (16 fiches sur 18)
Données : plan-p3.js v1.3 | manifeste.js v1.83 | glossaire-p3.js v2.32 | sal-01-p46.js v46.3
Quiz : A 1 577 | B 1 577 | C 1 577 | D 1 577 ; dernière réponse : C
Anomalies : 1 354 ; prochain n° = 1355 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 231 = sal-01-20-11, -11b, synthèse et audit ; Mawāhib t. 2, p. 205 et 207 ; al-Dardīr t. 1, p. 407
Textes attendus : aucun (lecture sur Shamela)
```
