# Rapport de vérification — unité 290 (2026-12-26) : les biens qui couvrent la dette

**Unité :** fiches zak-01-05-28, -29, -29b, -29c, -29d, -29e (6 fiches), à la suite dans `zak-01-p8.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 329–331 (Shamela 569, pages 879–881). Les segments 29b à 29e sont sans « ص » : ces fiches suivent al-Dardīr.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 483–484 (Shamela 21604, pages 482–483).
**Témoins :** al-Kharashī et al-ʿAdawī (91/557–559) ; al-Mawwāq (21611/914–916) ; ʿUlaysh (21614/594–597).

**Fichiers :**
- `data/lecons/zak/zak-01-p8.js` v1.1 (≈ 74 Ko) ;
- `data/glossaire-p3.js` v2.83 (2 termes : مُعَشَّر، مُفْلِس) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite290\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 41 fragments arabes cherchés par empreintes dans les pages lues : 40 trouvés ; le dernier (« بِعَدَمِ اشْتِرَاطِهِ », n° 1719) est coupé entre deux pages de ʿUlaysh (21614/595 et 596) et a été vérifié à la lecture. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour les six fiches.
   - **Mashhūr** : 29 (al-Dasūqī), 29e (al-Kharashī) ; 29c, d'après la même phrase d'al-Kharashī (signalé dans la fiche).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `wajib` 4, `mubah` 2 (29d, 29e).
3. **Divergences notables** :
   - 28 : la récolte doit-elle avoir « son année » ? Non (al-Dardīr, al-Dasūqī) ; oui, sa maturité (al-Kharashī) ;
   - 29 : comment estimer l'esclave qui se rachète (droit ancien) ;
   - 29c : l'année est-elle une condition (Ibn al-Qāsim), ou non (Ashhab) ; la maison du failli ;
   - 29e : l'objet offert (Ibn al-Qāsim, Ashhab).
4. **Calculs** relus : 16 − 10 = 6, 30 − 6 = 24, 24/40 = 0,6 ; 20 − 15 = 5, 40 − 5 = 35 ; 30/40 = 0,75 ; 24 − 10 = 14 ; exemples d'al-Dasūqī : 40, 40 et 20, puis 10.

## Anomalies n° 1715 à 1721

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1715 | 28 | Mawāhib (569/880) et ʿUlaysh (21614/596) : « خِدْمَةِ الْمُدِيرِ ». | **Corrigé** d'après al-ʿAdawī : « الْمُدَبَّرِ ». |
| 1716 | 29 | ʿUlaysh (21614/595) : « عَلَى أَنَّهُ مَنْ كَانَ تَدْبِيرُهُ ». | **Corrigé** d'après al-Dardīr : « عَلَى أَنَّهُ قِنٌّ ». |
| 1717 | 29 | Al-Dardīr, al-Kharashī : « مُخْدِمٍ » ; ʿUlaysh épelle « مُخْدَمٍ ». | **Précisé** : le titre suit ʿUlaysh. |
| 1718 | 29b | Mawāhib (569/880) : « وَإِنْ جَعَلَ مَنَابَهُ فِي حِصَاصِهِ ». | **Lecture proposée** d'après le sens : « جُهِلَ » ; aucun autre témoin. |
| 1719 | 29c | Al-Dasūqī (21604/483) : « بَعْدَ اشْتِرَاطِهِ ». | **Corrigé** d'après ʿUlaysh : « بِعَدَمِ اشْتِرَاطِهِ ». |
| 1720 | 29c | Al-ʿAdawī (91/558) : « وَثِيَابٍ جَمَعَتْهُ ». | **Corrigé** d'après al-Mawwāq : « ثِيَابِ جُمُعَتِهِ ». |
| 1721 | 29d | Al-Dardīr (21604/483) : « ثُمَّ أَخْرَجَ مَالًا يُجْعَلُ ». | **Corrigé** d'après al-Kharashī : « مَا لَا يُجْعَلُ ». |

Total : 1 721 ; prochain n° = 1722. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p8.js, glossaire-p3.js : OK. `verif.js` : 2 061 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 988 | B 1 988 | C 1 988 | D 1 988. Unité 290 : 24 questions, 6 par position ; première réponse : C (la dernière de l'unité 289 était A) ; dernière : C ; aucune position répétée. Les 24 réponses désignées ont été relues.
- Contrôle du site : 1 926 fiches chargées, erreurs 0, anomalies 0 ; rendu des 51 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 29c relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 291 = zak-01-05-30, -30b, -31, -32, -33, -33b, -33c (7 fiches : le salarié payé d'avance, les deux fois cent dinars, les fondations), dernières fiches du faṣl, à la suite dans `zak-01-p8.js`. Sources : Mawāhib t. 2, p. 331–332 (Shamela 569/881 et suivantes) ; al-Dardīr / al-Dasūqī à partir de 21604/483 ; al-Kharashī à partir de 91/559 ; al-Mawwāq à partir de 21611/916 ; ʿUlaysh à partir de 21614/597.
Ensuite : unité 292 = synthèse `zak-01-05-syn` et audit de fin de faṣl.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 290)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 51 fiches sur 58
Données : plan-p3.js v1.15 | manifeste.js v1.97 | glossaire-p3.js v2.83 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.1
Quiz : A 1 988 | B 1 988 | C 1 988 | D 1 988 ; dernière réponse : C
Anomalies : 1 721 ; prochain n° = 1722 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 291 = zak-01-05-30 à -33c (7 fiches), Mawāhib t. 2, p. 331–332
Textes attendus : aucun (lecture sur Shamela)
```
