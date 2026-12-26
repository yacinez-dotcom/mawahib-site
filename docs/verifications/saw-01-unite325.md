# Rapport de vérification — unité 325 (2026-12-26) : ce qui rend le jeûne valable (3)

**Unité :** fiches saw-01-03-11, -12, -13, -14, -14b, -14c (6 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 422–424 (Shamela 569, pages 972–974).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 522–523 (Shamela 21604, pages 521–522).
**Témoins :** al-Kharashī et al-ʿAdawī (91/602–603) ; al-Mawwāq (21611/1002 et 1008–1011) ; ʿUlaysh (21614/651–653).

**Fichiers :**
- `data/lecons/saw/saw-01-p3.js` v1.2 (≈ 92 Ko) ;
- inchangés : le glossaire (aucun terme nouveau), le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite325\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 24 fragments arabes cherchés dans le texte des pages lues : 24 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 11, l'avis rapporté par Ibn Ḥabīb donné avec ses deux exemples (cinq ans, dix ans) ; 13, un conseil de prudence qui ne venait pas des textes retiré.
3. **Statuts** : mashhūr : 11, 12, et 14b (« الْأَشْهَرُ », selon Ibn ʿAbd as-Salām). Muʿtamad confirmé pour les six. En 14b, l'avis retenu sur le trouble sans écoulement n'est pas celui que ce savant dit « plus connu » : la fiche donne les deux. Tarjīḥ d'al-Ḥaṭṭāb : 14b. `wajib` 5, `mubah` 1.
4. **Divergences** : 11, 12, 13 (refaire l'intention après un évanouissement nocturne), 14, 14b.
5. **Choix de rédaction** : 14, 14b, mots simples et pudiques, l'alerte le dit ; les cas particuliers énumérés par les textes ne sont pas repris. 11 à 13 et 14c, les exemples renvoient au médecin ou rappellent le droit de rompre en cas de malaise.
6. **À traiter plus loin** : 14 annonce que l'expiation est dans la partie suivante (saw-01-04).

## Anomalies (2 nouvelles)
- 1873 (13) : Mawāhib 569/972 « لِقَتْلِهِ » ; lire sans doute « لِقِلَّتِهِ ». Résolue d'après le contexte.
- 1874 (14b) : Mawāhib 569/974, citation d'Ibn Bashīr sur le regard : « أَمْنَى » et « أَمْذَى » sans doute échangés, d'après la même citation (569/973) et al-Mawwāq (21611/1002). Résolue.

Dernier n° 1874 (n° 1717 annulé), soit 1 873 anomalies ; prochain n° = 1875. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p3.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 138 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 190 | B 2 190 | C 2 189 | D 2 184. Unité 325 : 18 questions ; dernière réponse : D ; aucune position répétée. Les 18 réponses désignées ont été relues.
- Contrôle du site : 2 120 fiches chargées, erreurs 0, anomalies 0 ; rendu des 19 pages de saw-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 326 = saw-01-03-15 à -20 (7 fiches : 15, 16, 17, 18, 19, 19b, 20), puis la synthèse et l'audit de la partie. Sources : Mawāhib t. 2, p. 424–426 (569/974–976) ; al-Dardīr / al-Dasūqī t. 1, p. 523–525 (21604/522–524) ; al-Kharashī 91/603 ; al-Mawwāq 21611/1011 ; ʿUlaysh 21614/653.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 325)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 ✓ | saw-01-03 : 01 à 14c ✓ (19 fiches sur 26 ; 69 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.105 | glossaire-p3.js v2.111 | saw-01-p1.js v1.4 et p2 v1.3 figés | saw-01-p3.js v1.2
Quiz : A 2 190 | B 2 190 | C 2 189 | D 2 184 ; dernière réponse : D
Anomalies : dernier n° 1874 (n° 1717 annulé) ; prochain n° = 1875 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 326 = saw-01-03-15 à -20, synthèse et audit, Mawāhib t. 2, p. 424–426
Textes attendus : aucun (lecture sur Shamela)
```
