# Rapport de vérification — unité 300 (2026-12-26) : celui qui peut travailler, combien donner, le débiteur, les collecteurs

**Unité :** fiches zak-01-07-07, -08, -09, -10, -11, -11b, -11c, -12 (8 fiches), à la suite dans `zak-01-p9.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 346–350 (Shamela 569, pages 896–900). Les segments 11b et 11c sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 494–495 (Shamela 21604, pages 493–494).
**Témoins :** al-Kharashī et al-ʿAdawī (91/569–571) ; al-Mawwāq (21611/930–938) ; ʿUlaysh (21614/607–609).

**Fichiers :**
- `data/lecons/zak/zak-01-p9.js` v1.4 (≈ 179 Ko) ; figé, l'unité suivante ouvre `zak-01-p10.js` ;
- `data/glossaire-p3.js` v2.89 (4 termes : كَسْب، كِفَايَة، جَابٍ، مُفَرِّق) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite300\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 49 fragments arabes cherchés par empreintes dans les pages lues : 47 trouvés ; 1 est une lecture proposée (« تت مَحَلُّهُ إذَا », n° 1781) ; 1 (11b, as-Sanhūrī) commençait au milieu d'un mot : citation reprise au mot exact, « وَلَا يُسْتَعْمَلُ », et vérifiée à la lecture (91/570). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 08 : ce que dit Mālik du logement, ramené à ce que porte le texte ; un prénom de l'exemple repris dans le quiz avec d'autres chiffres ; 10 : « tous le refusent » retiré, car at-Tatāʾī place le désaccord ailleurs.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches (10 : al-Dasūqī ; al-Dardīr cite l'hésitation sans trancher).
   - **Mashhūr** : 07, 08 (at-Tawḍīḥ, par al-Ḥaṭṭāb ; al-Dasūqī).
   - **Rājiḥ** : 10 (Ibn ʿAbd as-Salām, préféré par al-Ḥaṭṭāb).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 10.
   - **Hukm** : `mubah` 5 (07, 08, 09, 10, 12), `wajib` 3 (11, 11b, 11c).
4. **Divergences notables** :
   - 08 : celui qui possède le minimum : al-Lakhmī juge faible l'avis retenu ;
   - 10 : l'avis de Khalīl lui-même ; l'objet de l'hésitation ; le délai ;
   - 11b : conditions de la tâche, ou du salaire seulement.
5. **Calculs** relus : 40 − 25 = 15 ; 12 000 − 7 000 = 5 000, 6 000 − 5 000 = 1 000 ; 100 − 10 = 90 ; 30 − 12 = 18.

## Anomalies n° 1780 à 1784

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1780 | 10 | Mawāhib (569/899) : « دُونَ تَقَدُّمِ شَرْطِ إجْزَائِهِ » ; al-Mawwāq (21611/936) : « شَرْطِهِ أَجْزَأَهُ ». | **Corrigé** d'après al-ʿAdawī : « شَرْطٍ أَجْزَأَهُ ». |
| 1781 | 10 | ʿUlaysh (21614/608) : « أتت مَحَلُّهُ إذْ تَوَاطَأَ ». | **Corrigé** d'après al-Dasūqī : « تت مَحَلُّهُ إذَا تَوَاطَأَ » (at-Tatāʾī). |
| 1782 | 11 | ʿUlaysh (21614/608) : « لِإِتْيَانِ السَّعَادَةِ ». | **Corrigé** d'après al-Dasūqī : « السُّعَاةِ ». |
| 1783 | 11b | Al-Bājī : « الْخِرَاصَةِ » (569/899) ; « الْحِرَاسَةِ وَالسُّوقِ » (al-ʿAdawī, 91/570). | **Non tranché** : estimer les récoltes, ou garder le bétail. Sans effet sur la règle. |
| 1784 | 12 | Al-Kharashī (91/571) : « لَمْ يَفُتْهُ » ; al-Dasūqī (21604/494) : « بِخَطِّ أَحَدِهِمَا ». | **Corrigé** : « لَمْ يُغْنِهِ » (al-Dardīr) ; « بِحَظِّ ». |

Total : dernier n° 1784 (n° 1717 annulé), soit 1 783 anomalies ; prochain n° = 1785. Non résolus : 53 (le n° 1783 s'ajoute, sans effet), dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p9.js, glossaire-p3.js : OK. `verif.js` : 2 081 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart).
- `quizstat.js` (tout le cours) : A 2 036 | B 2 036 | C 2 036 | D 2 036. Unité 300 : 32 questions, 8 par position ; première réponse : D (la dernière de l'unité 299 était C) ; dernière : C ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 1 970 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 301 = zak-01-07-12b, -12c, -12d, -13, -13b, -14, -15 (7 fiches). Sources : Mawāhib t. 2, p. 350 (Shamela 569/900) ; al-Dardīr / al-Dasūqī t. 1, p. 495–496 (21604/494–495) ; al-Kharashī à partir de 91/571 ; al-Mawwāq à partir de 21611/938 ; ʿUlaysh à partir de 21614/609. Dans une nouvelle partie, `zak-01-p10.js` (manifeste à compléter).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 300)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 12 ✓ (15 fiches sur 70)
Données : plan-p3.js v1.18 | manifeste.js v1.98 | glossaire-p3.js v2.89 | zak-01-p1 à -p9 figés (p9 v1.4)
Quiz : A 2 036 | B 2 036 | C 2 036 | D 2 036 ; dernière réponse : C
Anomalies : dernier n° 1784 (n° 1717 annulé) ; prochain n° = 1785 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 301 = zak-01-07-12b à -15 (7 fiches), Mawāhib t. 2, p. 350, dans zak-01-p10.js
Textes attendus : aucun (lecture sur Shamela)
```
