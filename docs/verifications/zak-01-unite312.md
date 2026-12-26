# Rapport de vérification — unité 312 (2026-12-26) : la zakât al-fitr : ce qui est recommandé, et le voyageur

**Unité :** fiches zak-01-08-08, -09, -10, -11, -12, -13, -13b (7 fiches), à la suite dans `zak-01-p12.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 373–375 (Shamela 569, pages 923–925). Tous les segments ont un « ص » (13 et 13b partagent le même).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 507–508 (Shamela 21604, pages 506–507).
**Témoins :** al-Kharashī et al-ʿAdawī (91/586) ; al-Mawwāq (21611/967–968) ; ʿUlaysh (21614/627–628).

**Fichiers :**
- `data/lecons/zak/zak-01-p12.js` v1.2 (≈ 115 Ko) ;
- `data/glossaire-p3.js` v2.100 (1 terme : غَلِث) ; ≈ 186 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

## Contrôles
1. **Traçabilité** : 32 fragments arabes cherchés par empreintes dans les pages lues : 32 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 11 : « tout le monde est d'accord » dépassait les textes, remplacé par la réponse de la Mudawwana ; 09 : deux phrases absentes des textes retirées (l'ordre entre mesurer et tamiser). Contrôles refaits ensuite.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; 11 : al-Dardīr signale que la Mudawwana, à première vue, en fait une obligation.
   - **Rājiḥ** : 09 (Ibn ʿArafa, « الْأَظْهَرُ », al-Dardīr).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 13b (donner pour un autre suffit s'il a été prévenu).
   - **Hukm** : `mandub` 6 (08 à 13), `mubah` 1 (13b).
4. **Divergences notables** : 09 (la limite du mélange) ; 11 (recommandé ou obligatoire) ; 12 (deux sens de la phrase) ; 13b (donner à l'insu de l'absent ; l'aliment).
5. **Calcul** relu : 1 + 1 + 1 = 3.
6. **Époque** : 11 porte « règle ancienne » et une alerte (États, mosquées, associations d'aujourd'hui) ; 10 : l'esclave libéré, droit ancien.

## Anomalies
Aucune nouvelle. N° 1807 (09) et 1808 (10) citées dans leurs fiches. Dernier n° 1815 ; prochain n° = 1816. Non résolus : 54, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : deux fichiers OK. `verif.js` : erreurs 0, doublons 0 ; 2 108 termes.
- Renvois vers des fiches à venir : 14 (dans 12), 15 (dans 05), 15b (dans 07), 17 (dans 01, 07).
- `quizstat.js` : A 2 115 | B 2 114 | C 2 114 | D 2 115 ; 28 questions, 7 par position, aucune position répétée ; dernière réponse : A. Les réponses désignées ont été relues.
- Site : 2 045 fiches chargées, erreurs 0, anomalies 0 ; rendu des 20 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 313 = zak-01-08-14, -15, -15b, -16, -17, -18 (6 fiches), la synthèse `zak-01-08-syn` et l'audit de fin de faṣl : fin du livre de la zakât. Sources : Mawāhib t. 2, p. 375–377 (Shamela 569/925–927) ; al-Dardīr / al-Dasūqī t. 1, p. 508–509 (21604/507–508) ; al-Kharashī 91/586–588 ; al-Mawwāq 21611/968–972 ; ʿUlaysh 21614/628–629.
À citer dans les alertes : n° 1809 (15), 1810 (16). À vérifier : 18, l'avis d'Abū Muṣʿab, rapporté différemment par al-Ḥaṭṭāb et al-Dasūqī.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 312)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -07 ✓ | zak-01-08 : 01 à 13b ✓ (20 fiches sur 26)
Données : plan-p3.js v1.21 | manifeste.js v1.101 | glossaire-p3.js v2.100 | zak-01-p1 à -p11 figés | zak-01-p12.js v1.2
Quiz : A 2 115 | B 2 114 | C 2 114 | D 2 115 ; dernière réponse : A
Anomalies : dernier n° 1815 (n° 1717 annulé) ; prochain n° = 1816 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 313 = zak-01-08-14 à -18 (6 fiches), synthèse et audit : fin du livre de la zakât
Textes attendus : aucun (lecture sur Shamela)
```
