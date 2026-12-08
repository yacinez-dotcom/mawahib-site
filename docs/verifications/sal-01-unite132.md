# Rapport de vérification — unité 132 (2026-12-07) : audit des n° 1022 à 1040 ; jouer avec sa barbe, mosquée non carrée ; synthèse et fin du faṣl sal-01-06

**Unité :** audit des anomalies n° 1022 à 1040 ; fiches sal-01-06-80, -80b ; synthèse sal-01-06-syn.
**Source :** Mawāhib al-Jalīl, t. 1, p. 552 (Shamela 569, page 551).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 255 (Shamela 21604, page 254) ; pour l'audit, t. 2, p. 337 (21604/887).
**Témoins :** al-Kharashī (91/293) ; al-Mawwāq (21611/465–466) ; az-Zurqānī (14297/388) ; Minaḥ al-Jalīl (21614/261–262) ; Bahrām (147313/316) ; at-Tawḍīḥ (14442/288, 393) ; al-Bayān wa t-taḥṣīl (21751/262–263, 288 ; t. 1, p. 287–288, 313).
**Fichiers :** `data/lecons/sal/sal-01-p18.js` v18.3 (≈ 152 Ko, fermé) ; `data/plan-p2.js` v1.3 ; `data/glossaire-p3.js` v1.49. Inchangé : manifeste.js v1.54.

## Audit des n° 1022 à 1040 (fait en début d'unité)
- **n° 1039** (image faite d'une matière qui ne dure pas) : la source d'al-Ḥaṭṭāb est at-Tawḍīḥ, t. 1, p. 290 (14442/288) : « وكذلك إن لم يقم كالعجين، خلافا لأصبغ ». La phrase tronquée est complétée ; al-Dardīr (t. 2, p. 337) confirme l'interdiction, « عَلَى الرَّاجِحِ ». « Non résolu » → **résolu** ; **sal-01-06-78** complétée, et le commentaire d'Ibn al-Ḥājib y est désormais nommé.
- **Les 18 autres** : aucun témoin nouveau trouvé ni recherché de façon systématique ; sans changement. Restent non résolus dans cette tranche : n° 1027 et 1032 (deux noms douteux, non repris dans les fiches).
- **Résultat** : une fiche complétée (remarque seulement) ; aucune règle modifiée.

## Découpage
- 80 : jouer avec sa barbe ou autre chose ; la bague déplacée pour compter.
- 80b : la mosquée non carrée. **Absent du « ص ».** Titre français corrigé au plan (« non carrée », et non « non orientée »).
- syn : synthèse du faṣl ; tableau construit par le site à partir des 107 fiches ; quiz de 8 questions tirées des fiches vérifiées.

## Contrôles
1. **Traçabilité** : 22 fragments arabes cherchés dans les pages lues ; tous retrouvés du premier coup, commençant et finissant à une frontière de mot.
2. **Attributions** : chaque fragment cherché dans l'ouvrage auquel la fiche l'attribue, sharḥ et ḥāshiya séparés ; aucun écart. La réponse d'al-ʿUtbiyya n'est pas donnée à Mālik, que les textes lus ne nomment pas pour elle.
3. **Statuts** : aucun `mashhur` ni `rajih`. 80b : deux avis `qawl`, sans attribution. Muʿtamad confirmé pour 80 ; pour 80b, confirmé pour la construction seulement, al-Dardīr ne tranchant pas pour la prière. Tarjīḥ d'al-Ḥaṭṭāb : aucun.
4. **Divergences** : 80 : les poils de la barbe (al-Dasūqī, selon que le corps humain est dit pur ou impur après la mort). Mention de « ح » dans la ḥāshiya sur ces deux segments : aucune.
5. **Langue** : titres arabes et français identiques au plan (107 sur 107) ; contrôle « lettres latines dans l'arabe » : 0. 2 termes ajoutés : مُرَبَّع، صُفُوف.
6. **Compréhension** : règles pratiques autonomes. En 80b, la raison (rangs droits) est dans la règle même.

## Anomalies (n° 1041 à 1043)
| n° | Lieu | Constat | Statut |
|---|---|---|---|
| 1041 | 569/551 | « رَسْمِ طَلَّقَ ابْنُ حَبِيبٍ » : nom d'un cahier d'al-ʿUtbiyya, mal vocalisé | Corrigé (al-Bayān, 21751/262) |
| 1042 | 569/551 | « وَهُوَ فِي الصَّلَاةِ » (bague à droite) absent de l'édition d'al-Bayān | Précisé (21751/288) |
| 1043 | 21614/262 | Minaḥ : « فِي الْمَسْجِدِ الْمُرَبَّعِ », négation manquante | Corrigé (matn) |

Total : 1 043. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 897, 898, 899, 901, 905, 906, 910, 912, 915, 917, 942, 954, 968, 982, 987, 997, 1003, 1009, 1027, 1032 (tous sans effet sur les règles). **Prochain audit : n° 1041 et suivants, en début d'unité 135**, ou plus tôt au-delà de 8 alertes.

## Contrôles techniques
- `node --check` : sal-01-p18.js v18.3, plan-p2.js v1.3, glossaire-p3.js v1.49 : OK.
- `verif.js` : p18, 26 fiches et la synthèse, A 28 | B 28 | C 28 | D 28, erreurs 0 ; glossaires : 1 486 termes, doublons 0.
- `quizstat.js` (cours) : A 908 | B 908 | C 908 | D 908 ; première réponse de l'unité C (fin 131 : B) ; aucune position répétée d'une question à l'autre, jonctions comprises ; dernière réponse : B.
- `quizdump.js` : 16 questions relues, aucune erreur.
- `controle_site.py` (tout le site) : données 884 fiches, 1 486 termes, erreurs 0, anomalies 0 ; rendu 903 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
2 fiches `verifie` ; synthèse livrée ; **faṣl sal-01-06 terminé (107 fiches)**.

## ÉTAT DU PROJET — 2026-12-07 (fin de l'unité 132)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -06 ✓ (sal-01-06 : 107 fiches et synthèse)
Données : plan.js v2.09 (figé) | plan-p2.js v1.3 | manifeste.js v1.54 | glossaire-p3.js v1.49 | sal-01-p18.js v18.3 (fermé)
Quiz : A 908 | B 908 | C 908 | D 908 ; dernière réponse : B
Anomalies : 1 043 ; prochain n° = 1044
Prochaine unité : 133 = squelette du faṣl sal-01-07 (la station debout et ce qui la remplace ; Mawāhib, t. 2, p. 2–7, Shamela 569/552–557 ; al-Dardīr 21604/254 et suivantes), puis ses premières fiches, dans une nouvelle partie sal-01-p19.js (manifeste à compléter)
Textes attendus : aucun (lecture sur Shamela)
```
