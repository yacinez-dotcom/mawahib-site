# Rapport de vérification — unité 321 (2026-12-26) : ce qui est recommandé au jeûneur (3)

**Unité :** fiches saw-01-02-09, -10, -10b, -11, -12, -13, -13b, -13c (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 413–415 (Shamela 569, pages 963–965).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 516–517 (Shamela 21604, pages 515–516).
**Témoins :** al-Kharashī et al-ʿAdawī (91/596–597) ; al-Mawwāq (21611/996–999) ; ʿUlaysh (21614/642–643).

**Fichiers :**
- `data/lecons/saw/saw-01-p2.js` v1.2 (≈ 87 Ko) ;
- `data/glossaire-p3.js` v2.108 (5 termes : تَتَابُع، تَمَتُّع، فِدْيَة، الْأَيَّامُ الْغُرُّ، الْأَيَّامُ الْبِيضُ) ; ≈ 191 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite321\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 37 fragments arabes cherchés dans le texte des pages lues : 37 trouvés ; l'un d'eux est à cheval sur deux pages (« بَدَأَ بِأَيِّهِمَا » / « شَاءَ », 569/963–964). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 13b et 13c, « le jeûne reste valable », que les passages ne disent pas, retiré ; 12, une attribution à al-Jazūlī précisée, et une explication ramenée au texte ; 13b, statut « répandu » attribué à ʿUlaysh, qui le donne.
3. **Segment sans « ص »** : 10b, non commenté par al-Ḥaṭṭāb ; la fiche suit al-Dardīr et les témoins, et l'alerte le dit.
4. **Statuts** : mashhūr : 12 (Zarrūq, al-Dasūqī), 13b (ʿUlaysh). Muʿtamad confirmé pour les huit ; 13c sous conditions. Aucun tarjīḥ d'al-Ḥaṭṭāb. `mandub` 6, `makruh` 2.
5. **Divergences** : 09 à 13c, une ou deux par fiche ; notamment 12 (l'assoiffé peut-il manger ?), 13 (les jours que jeûnait Mālik), 13c (les conditions discutées).
6. **Choix de rédaction** : 12, la règle et l'exemple renvoient au médecin. « قِرَان » n'est pas un terme du glossaire : une fois les signes retirés, il se confond avec « قُرْآن ».

## Anomalies (4 nouvelles)
- 1862 (11) : Mawāhib 569/964 « قَبْلَ نَذْرِهِ » dans une phrase qui parle d'un jeûne d'expiation. Sans effet sur la règle. Résolue d'après le contexte.
- 1863 (12) : Mawāhib 569/964 « وَلَا يُعِدِ الشُّرْبَ » ; al-Dasūqī : « وَلَا يَعْدِلُ عَنْ الشُّرْبِ ». Résolue.
- 1864 (13b) : al-Mawwāq 21611/998, hadith des trois jours : il manque le quatorzième. Résolue d'après le contexte.
- 1865 (13c) : parole de Muṭarrif attribuée à al-Ḥaṭṭāb ; absente des pages 569/963–966, présente chez al-Mawwāq (21611/998). Résolue.

Citées aussi : 1828 (11), 1829 (13b). Dernier n° 1865 (n° 1717 annulé), soit 1 864 anomalies ; prochain n° = 1866. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 135 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 167 | B 2 167 | C 2 166 | D 2 163. Unité 321 : 27 questions ; dernière réponse : B ; aucune position répétée. Les 27 réponses désignées ont été relues.
- Contrôle du site : 2 095 fiches chargées, erreurs 0, anomalies 0 ; rendu des 16 pages de saw-01-02 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 13c regardée à l'écran.

## Verdict
8 fiches `verifie`. Le renvoi de saw-01-01-25 vers saw-01-02-09 est résolu.

## Suite
Prochaine unité : 322 = saw-01-02-14, -15, -15b, -16, -17, -18 (6 fiches), puis la synthèse et l'audit de la partie. Sources : Mawāhib t. 2, p. 415–417 (569/965–967) ; al-Dardīr / al-Dasūqī t. 1, p. 517 et suivantes (21604/516) ; al-Kharashī 91/597 ; al-Mawwāq 21611/999 ; ʿUlaysh 21614/643.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 321)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 : 01 à 13c ✓ (16 fiches sur 22 ; 44 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.104 | glossaire-p3.js v2.108 | saw-01-p1.js v1.4 figé | saw-01-p2.js v1.2
Quiz : A 2 167 | B 2 167 | C 2 166 | D 2 163 ; dernière réponse : B
Anomalies : dernier n° 1865 (n° 1717 annulé) ; prochain n° = 1866 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 322 = saw-01-02-14 à -18, synthèse et audit, Mawāhib t. 2, p. 415–417
Textes attendus : aucun (lecture sur Shamela)
```
