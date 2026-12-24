# Rapport de vérification — unité 215 (2026-12-24) : fin du faṣl sal-01-17 (la prière de la peur), synthèse et audit

**Unité :** fiches sal-01-17-12, -12b, -12c, -12d, -12e, -13 et synthèse sal-01-17-syn, dans une nouvelle partie `sal-01-p44.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 188–189 (Shamela 569, pages 738–739) : lemmes 12 et 13 ; 12b, 12c, 12d et 12e sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 394–396 (Shamela 21604, pages 393–395).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/450–451) ;
- al-Mawwāq (21611/713–715) ;
- ʿUlaysh (21614/446–447) ;
- al-Dhakhīra (1717/819–824).

**Fichiers :**
- `data/lecons/sal/sal-01-p44.js` v44.0 (nouveau, ≈ 36 Ko) ;
- `data/manifeste.js` v1.81 (charge sal-01-p44.js) ;
- `data/glossaire-p3.js` v2.24, avec 2 termes (صَلَاةُ أَمْنٍ, سَوَاد) ;
- inchangés : sal-01-p43.js v43.4 (figé), plan-p3.js v1.0, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite215\` sur le PC (décision du 2026-12-13).

## Audit de fin de faṣl
- **Anomalies du faṣl (n° 1296 à 1304)** : toutes corrigées ou précisées ; aucune ne reste ouverte.
- **Alertes en attente** : nouvelle recherche dans al-Dhakhīra (1717/700–820) et at-Tawḍīḥ (14442/480–640), pour les n° 1261, 1271 et 1295 : aucun témoin. Les n° 1132, 1146, 1182, 1184 et 1193 n'ont pas été recherchés de nouveau. Les 8 restent ouvertes ; aucune n'est bloquante.
- **Plan et fiches** : 27 segments, 27 fiches, toutes `verifie` ; titres, titres arabes et matn identiques au plan (0 écart). Aucun renvoi interne vers une fiche absente.

## Contrôles
1. **Traçabilité** : 43 fragments arabes contrôlés par empreintes, livre par livre. 42 retrouvés directement ; « وَلَا إعَادَةَ عَلَيْهِمْ إنْ أَمِنُوا فِي الْوَقْتِ » lu chez al-Mawwāq (21611/714), dernier mot collé au suivant.
2. **Attributions** : chaque citation se trouve dans le livre auquel la fiche l'attribue. Trois corrections à la relecture :
   - 12c : une erreur fréquente contredisait al-Lakhmī (craindre l'ennemi suffit, sans l'avoir vu) ; remplacée ;
   - 12d : un détail de l'exemple, sans appui dans les pages lues, retiré ;
   - 13 : au maghrib, le troisième groupe a prié comme prévu ; il n'est plus comparé à un retardataire.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les six fiches ; en 13, al-Dardīr et ʿUlaysh préfèrent le premier avis à celui de Saḥnūn.
   - **Mashhūr** : 12b, pas de reprise (al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 12.
   - **Hukm** : `wajib` pour 12 ; `mubah` pour 12b et 12c (rien à refaire) ; `sunna` pour 12d, 12e et 13.
4. **Cohérence** : 12c renvoie à sal-01-05-15b, où celui qui a eu peur à tort d'une bête ou d'un voleur refait sa prière par recommandation ; le combattant, non.
5. **Langue** : titres, titres arabes et matn repris du plan par script (6 sur 6) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Synthèse sal-01-17-syn
8 questions, dont 2 mises en situation. Elles renvoient aux fiches 01, 03, 05, 07b, 08b, 08c, 09b, 10, 10b, 12b, 12e et 13. Le tableau récapitulatif est construit par B3 à partir des 27 fiches.

## Anomalies n° 1303 et 1304

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1303 | 12e | Al-Dhakhīra (1717/824) : l'imam attend que le second groupe ait complété, se prosterne avec lui, puis salue. | **Précisé** : al-Mawwāq (21611/715) rapporte de la Mudawwana la règle que suivent al-Dardīr et la fiche. |
| 1304 | 13 | Al-Mawwāq (21611/715) : « وَأَصْبَغُ وَابْنُ يُونُسَ » range Ibn Yūnus parmi les tenants du premier avis. | **Précisé** : plus loin, il cite son choix pour l'avis de Saḥnūn ; son nom doit ouvrir la phrase suivante. |

Total : 1 304 ; prochain n° = 1305. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p44.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` : p44 (7 fiches, synthèse comprise), 1 829 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 494 | B 1 494 | C 1 494 | D 1 494.
  - Unité 215 (32 questions, synthèse comprise) : 8 par position ; première réponse : B (la dernière de l'unité 214 était A) ; aucune position répétée ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 448 fiches de règles, erreurs 0, anomalies 0 ; rendu des 28 fiches du faṣl (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches et la synthèse `verifie`. **Faṣl sal-01-17 terminé.**

## Suite
Prochaine unité : 216 = squelette du faṣl sal-01-18 (« فَصْلٌ سُنَّ لِعِيدٍ رَكْعَتَانِ … », la prière des deux fêtes), dans `plan-p3.js`. Sources : Mawāhib t. 2, p. 189–198 (Shamela 569/739–748) ; al-Dardīr t. 1, à partir de la p. 396 (Shamela 21604/395) ; al-Kharashī 91/452 ; al-Mawwāq 21611/716 ; ʿUlaysh 21614/447.
Jalon : il reste quatre fuṣūl au Kitāb al-Ṣalāt (sal-01-18 à -21). L'étape 2, le chargement des données par kitāb (`docs/etape2-chargement-par-kitab.md`), est à décider avec l'utilisateur avant la fin de ce livre.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 215)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -17 ✓ (sal-01-17 : 27 fiches + synthèse)
Données : plan-p3.js v1.0 | manifeste.js v1.81 | glossaire-p3.js v2.24 | sal-01-p44.js v44.0 (≈ 36 Ko)
Quiz : A 1 494 | B 1 494 | C 1 494 | D 1 494 ; dernière réponse : C
Anomalies : 1 304 ; prochain n° = 1305 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 216 = SQUELETTE du faṣl sal-01-18 (les deux fêtes), Mawāhib t. 2, p. 189–198 ; al-Dardīr t. 1 dès p. 396
Textes attendus : aucun (lecture sur Shamela)
```
