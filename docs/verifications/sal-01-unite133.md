# Rapport de vérification — unité 133 (2026-12-08) : squelette du faṣl sal-01-07 ; la station debout, l'appui, la position assise, la position couchée

**Unité :** squelette de sal-01-07 (20 segments) ; fiches sal-01-07-01, -01b, -01c, -02, -02b, -03, -04, -04b.
**Source :** Mawāhib al-Jalīl, t. 2, p. 2–4 (Shamela 569, pages 552–554) ; p. 5 pour une réponse reprise en 01b.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 255–258 (Shamela 21604, pages 254–257).
**Témoins :** al-Kharashī et al-ʿAdawī (91/293–295) ; al-Mawwāq (21611/467–469) ; az-Zurqānī et al-Bunānī (14297/389–393) ; Bahrām (147313/316–319) ; Ibn Ghāzī (14605/73) ; le Mukhtaṣar seul (11355/42) ; la Mudawwana (587/59 ; t. 1, p. 171) ; at-Tawḍīḥ (14442/347, 349) ; al-Bayān wa t-taḥṣīl (21751/493 ; t. 1, p. 519).
**Fichiers :** nouveau `data/lecons/sal/sal-01-p19.js` v19.0 (≈ 46 Ko) ; `data/plan-p2.js` v1.4 ; `data/manifeste.js` v1.55 ; `data/glossaire-p3.js` v1.50.

## Squelette (t. 2, p. 2–7)
20 segments : les 10 lemmes du « ص », dont un découpé en deux (02, 02b), et 9 segments absents du « ص » (01b, 01c, 04b à 04f, 06b, 10b). Les titres des segments non encore rédigés seront revus à leur fiche.

## Contrôles
1. **Traçabilité** : 41 fragments arabes (citations et matn) cherchés dans les pages lues ; tous retrouvés du premier coup, commençant et finissant à une frontière de mot.
2. **Attributions** : chaque fragment cherché dans l'ouvrage auquel la fiche l'attribue, sharḥ et ḥāshiya séparés ; aucun écart. Corrigé en relecture : la raison de la nullité, sur le dos avec la tête vers la qibla, ramenée aux mots d'al-Dasūqī (04b).
3. **Statuts** :
   - 01 : la peine passagère ne dispense pas `mashhur` (al-Dasūqī : « عَلَى الْمَشْهُورِ »).
   - 03 : s'asseoir en tailleur `mashhur` (al-Jawāhir, par al-Ḥaṭṭāb).
   - Les autres `qawl` ou `non_precise`.
   - Muʿtamad confirmé par al-Dardīr / al-Dasūqī pour les huit fiches, avec deux réserves : en 01, le cas du malade n'est pas tranché ; en 02b, al-Dardīr et al-Dasūqī retiennent des avis contraires sur un degré.
   - Tarjīḥ d'al-Ḥaṭṭāb : en 01 (sens de « بِفَرْضٍ »), 02 (le temps de nécessité), 04 (exprès ou par oubli).
4. **Divergences notables** :
   - 01 : le witr et les deux rakʿas de l'aube.
   - 01c : l'avis contraire de Sanad.
   - 02 : l'épouse comme appui (al-Dardīr ; al-ʿAdawī, az-Zurqānī).
   - 02b : debout appuyé ou assis sans appui : ordre recommandé (al-Dardīr) ou obligatoire (al-Dasūqī, d'après al-Bunānī).
   - 04 : refaire après un appui léger ; l'ignorant ; l'oubli.
   - 04b : le malade mal orienté (la Mudawwana).
   - Mentions de « ح » dans la ḥāshiya : deux (01, sens de « بِفَرْضٍ » ; 02b), conformes à Mawāhib, reprises.
5. **Langue** : titres arabes et français identiques au plan ; contrôle « lettres latines dans l'arabe » : 0. 4 termes ajoutés : اسْتِنَاد، اضْطِجَاع، تَرَبُّع، عِمَاد.
6. **Compréhension** : règles pratiques autonomes. 01c : statut laissé en `mubah` (dispense), aucun texte lu ne disant ce que vaut la prière de celui qui reste debout.

## Anomalies (n° 1044 à 1047)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1044 | 569/553 | « ص » : « وَتَرَبُّعٌ » (nom) pour le verbe « وَتَرَبَّعَ » | Corrigé (al-Dardīr, Ibn Ghāzī) |
| 1045 | 21604/256 | « تَرْجِيحُ أَنَّ ابْنَ نَاجِيٍّ » : il manque « عَلَى » | Corrigé (al-Bunānī, 14297/391) |
| 1046 | 569/553 | « وَقَهَرَهُ عَلَى فِعْلِ الصَّلَاةِ » pour « عن » | Corrigé (az-Zurqānī, 14297/389) |
| 1047 | 14297/390 | « إن صلى قائمًا قاعدًا » : il manque « لا » | Corrigé (al-Dardīr) |

Total : 1 047. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032 (tous sans effet sur les règles). **Prochain audit : n° 1041 et suivants, en début d'unité 135**, ou plus tôt au-delà de 8 alertes.

## Contrôles techniques
- `node --check` : sal-01-p19.js v19.0, plan-p2.js v1.4, glossaire-p3.js v1.50, manifeste.js v1.55 : OK.
- `verif.js` : p19, 8 fiches, A 8 | B 8 | C 8 | D 8, erreurs 0 ; glossaires : 1 490 termes, doublons 0.
- `quizstat.js` (cours) : A 916 | B 916 | C 916 | D 916 ; première réponse de l'unité A (fin 132 : B) ; aucune position répétée d'une question à l'autre, jonctions comprises ; dernière réponse : A ; chaque fiche a une mise en situation.
- `quizdump.js` : 32 questions relues, aucune erreur.
- `controle_site.py` (tout le site) : données 892 fiches, 1 490 termes, erreurs 0, anomalies 0 ; rendu 911 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-08 (fin de l'unité 133)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -06 ✓ | sal-01-07 : squelette ✓ (20 segments), fiches 01 à 04b vérifiées (8 sur 20)
Données : plan.js v2.09 (figé) | plan-p2.js v1.4 | manifeste.js v1.55 | glossaire-p3.js v1.50 | sal-01-p18.js v18.3 (fermé) | sal-01-p19.js v19.0 (≈ 46 Ko)
Quiz : A 916 | B 916 | C 916 | D 916 ; dernière réponse : A
Anomalies : 1 047 ; prochain n° = 1048
Prochaine unité : 134 = sal-01-07-04c à -07 (gestes, Fātiḥa impossible debout, intention seule, cataracte ; Mawāhib 569/555–556, al-Dardīr 21604/257–261), dans sal-01-p19.js ; puis 135 = audit, sal-01-07-08 à -10b et synthèse
Textes attendus : aucun (lecture sur Shamela)
```
