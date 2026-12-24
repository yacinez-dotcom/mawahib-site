# Rapport de vérification — unité 237 (2026-12-24) : les funérailles (couvrir le défunt ; la prière : intention, takbīr, invocation, erreurs)

**Unité :** fiches sal-01-21-17, -18, -19, -20, -21, -22, -23, -23b (8 fiches), à la suite dans `sal-01-p47.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 212–217 (Shamela 569, pages 762–767). Le segment 23b est absent du « ص » ; en 23, le « ص » commence à « أَوْ سَلَّمَ ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 411–413 (Shamela 21604, pages 410–412).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/471–473) ;
- al-Mawwāq (21611/753–758) ;
- ʿUlaysh (21614/472–475).

**Fichiers :**
- `data/lecons/sal/sal-01-p47.js` v47.3 (≈ 177 Ko, désormais figé) ;
- `data/glossaire-p3.js` v2.36 (1 terme : « قَبْر ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.84, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite237\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Quatre des cinq anomalies nouvelles sont corrigées ; la cinquième (n° 1382) est sans effet sur la règle.

## Contrôles
1. **Traçabilité** : les fragments arabes ont été cherchés, sans voyelles, dans les pages des ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1379 à 1383).
2. **Attributions** : corrigées à la relecture : en 20, attendre l'imam qui s'est trompé est l'avis de cheikh Sālim, et les deux avis attribués à Ibn al-Qāsim sont signalés ; en 23b, Mālik (al-ʿUtbiyya, par ʿUlaysh) est ajouté.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 17, 18, 19, 20, 21 et 23. En 22, discuté : al-Dasūqī et ʿUlaysh rapportent que l'avis d'al-Lakhmī est retenu, alors que le mashhūr est contraire. En 23b, il va contre Khalīl : pas de nouvelle prière après l'enterrement (al-Dardīr, al-Dasūqī).
   - **Mashhūr** : 17 (même le conjoint couvre), 21 (Fātiḥa non recommandée), 22 (pas d'invocation après le quatrième), 23b (prier sur la tombe, selon al-Ḥaṭṭāb).
   - **Shādhdh** : 21 (Fātiḥa recommandée).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 20 et 21 (déconseillé, et non interdit), 23b.
   - **Hukm** : `fard` (18, 19, 21, d'après la fiche 01), `wajib` (17, 22, 23, 23b), `makruh` (20, attendre l'imam).
4. **Divergences notables** :
   - 17 : pour le conjoint, couvrir est recommandé (Ibn Nājī, al-Dardīr) ou obligatoire (ash-Shādhilī, az-Zurqānī).
   - 18 : l'intention, pilier (Khalīl) ou condition (al-Qabbāb).
   - 22 : invoquer ou saluer après le quatrième takbīr.
   - 23b : prier sur la tombe (Khalīl, al-Ḥaṭṭāb) ou non (al-Dardīr, al-Dasūqī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « وَالَى » (23), verbe défini dans la fiche seulement.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. En 23b, elle donne l'avis retenu et signale celui de Khalīl, que portent le titre et le matn.

## Anomalies n° 1379 à 1383

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1379 | 19 | Mawāhib (569/763) : « وَذَكَرَ حَدِيثَ يَعْنِي النَّجَاشِيِّ ». | **Corrigé** d'après la phrase : « نَعْيِ النَّجَاشِيِّ », l'annonce de sa mort. |
| 1380 | 22 | Mawāhib (569/766) : « يَثْبُتُ بَعْدَ الرَّابِعَةِ », sens renversé. | **Corrigé** d'après al-Dasūqī, ʿUlaysh et la suite du passage : « لَمْ يَثْبُتْ ». |
| 1381 | 22 | Al-Dardīr (21604/411) : « وَخَبَرُ ابْنِ أَبِي زَيْدٍ ». | **Corrigé** d'après l'explication d'al-Dasūqī : « وَخَيَّرَ », il laisse le choix. |
| 1382 | 22 | Mawāhib (569/766) : « وَدُعَاءٌ » expliqué par « اسْمُ فَاعِلٍ », qui ne convient pas. | **Non résolu**, sans effet sur la règle. |
| 1383 | 23b | ʿUlaysh (21614/475) : « لِسَمَاعِ عِيسَى بْنِ وَهْبٍ ». | **Corrigé** d'après al-Dasūqī : « عِيسَى مِنْ ابْنِ وَهْبٍ ». |

Total : 1 383 ; prochain n° = 1384. Non résolus : 51, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p47.js, glossaire-p3.js : OK.
- `verif.js` : 1 861 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 613 | B 1 613 | C 1 613 | D 1 613.
  - Unité 237 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 236 était A) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 561 fiches, erreurs 0, anomalies 0 ; rendu des 32 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 238 = sal-01-21-24, -24b, -25, -25b, -26, -26b et suite (8 fiches : le salut, le retardataire, le linceul). Sources : Mawāhib t. 2, p. 217 et suite (Shamela 569/767 et suite) ; al-Dardīr / al-Dasūqī t. 1, p. 413 et suite (Shamela 21604/412 et suite) ; al-Kharashī 91/473 et suite ; al-Mawwāq 21611/758 et suite ; ʿUlaysh 21614/475 et suite. Nouveau fichier `sal-01-p48.js`, à inscrire au manifeste. À relever en 25b : al-ʿAdawī (91/472) porte « فَالْوَاجِبُ أَنْ يُقَالَ » là où l'on attend « فَالْجَوَابُ ».

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 237)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 23b ✓ (32 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.84 | glossaire-p3.js v2.36 | sal-01-p47.js v47.3 (figé)
Quiz : A 1 613 | B 1 613 | C 1 613 | D 1 613 ; dernière réponse : B
Anomalies : 1 383 ; prochain n° = 1384 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 238 = sal-01-21-24 et suite (8 fiches), Mawāhib t. 2, p. 217 et suite ; al-Dardīr t. 1, p. 413 et suite
Textes attendus : aucun (lecture sur Shamela)
```
