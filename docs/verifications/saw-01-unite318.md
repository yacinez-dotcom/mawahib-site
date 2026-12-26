# Rapport de vérification — unité 318 (2026-12-26) : fin de la partie saw-01-01, synthèse et audit

**Unité :** fiches saw-01-01-24, -25, -26, -27 (4 fiches) et synthèse saw-01-01-syn (tableau des 28 règles, quiz de 10 questions). **La partie saw-01-01 (comment on sait que le ramadan commence) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 394–396 (Shamela 569, pages 944–946).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 514–515 (Shamela 21604, pages 513–514).
**Témoins :** al-Kharashī et al-ʿAdawī (91/593) ; al-Mawwāq (21611/986–988) ; ʿUlaysh (21614/639–640).

**Fichiers :**
- `data/lecons/saw/saw-01-p1.js` v1.3 (≈ 156 Ko) ; figé, la partie saw-01-02 ouvre `saw-01-p2.js` ;
- `data/glossaire-p3.js` v2.105 (1 terme : تَزْكِيَة) ; ≈ 189 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite318\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 4 fiches
1. **Traçabilité** : 19 fragments arabes cherchés par empreintes dans les pages lues : 19 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 26, une formule trop générale sur les dispenses ; 27, une voyelle d'une citation (« يُفَطِّرُهَا », comme dans la source).
3. **Statuts** : mashhūr : 26 (al-Burzulī) ; rājiḥ : 26 (Saḥnūn, préféré par al-Lakhmī). Muʿtamad confirmé pour les quatre. Tarjīḥ d'al-Ḥaṭṭāb : 24, 25. `mubah` 4.
4. **Divergences** : 24 (objection rapportée par al-ʿAdawī), 25 (celui qui reprend connaissance), 26 (par quoi commencer), 27 (l'épouse chrétienne qui jeûne).
5. **Choix de rédaction** : 27, mots simples et pudiques ; les cas de droit ancien cités par les textes ne sont pas repris, et l'alerte le dit. 26, l'exemple rappelle d'appeler un médecin.

## Audit de la partie saw-01-01
- **Plan et fiches** : 28 segments, 28 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi interne cassé. Quatre visent des fiches prévues au plan mais pas encore écrites : saw-01-05-09 (depuis 11), saw-01-02-09 (depuis 25), saw-01-04-01 et saw-01-06-08b (depuis 26).
- **Anomalies** : n° 1819 à 1826 (plan) et 1851 à 1855, toutes citées dans leur fiche.
- **Statuts** : `wajib` 12, `mubah` 8, `haram` 4, `mandub` 2, `makruh` 2.
- **Muʿtamad** : confirmé pour 27 fiches, avec correction de Khalīl en 08 et 11 ; non tranché en 17. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, 05, 08, 11, 12, 13, 14, 14b, 21, 24, 25.
- **Quiz** : 113 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations n'ont pas été recherchées de nouveau ; elles l'ont été unité par unité (315 à 318).

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01 ; 02 ; 05 ; 06 ; 09 et 11 ; 12 ; 13 ; 16 ; 22 ; 25.

## Anomalies
Aucune nouvelle ; 1826 citée (25). Dernier n° 1855 (n° 1717 annulé), soit 1 854 anomalies ; prochain n° = 1856. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 121 termes.
- `quizstat.js` (tout le cours) : A 2 152 | B 2 152 | C 2 151 | D 2 150. Unité 318 : 24 questions ; dernière réponse : A. Les 24 réponses désignées ont été relues.
- Contrôle du site : 2 079 fiches chargées, erreurs 0, anomalies 0 ; rendu des 29 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
4 fiches `verifie` et synthèse faite. Partie saw-01-01 terminée.

## Suite
Prochaine unité : 319 = saw-01-02-01 à -05 (5 fiches ; le passage d'al-Ḥaṭṭāb est long : 8 pages), dans une nouvelle partie, `saw-01-p2.js` (manifeste à compléter). Sources : Mawāhib t. 2, p. 396–403 (569/946–953) ; al-Dardīr / al-Dasūqī t. 1, p. 515–516 (21604/514–515) ; al-Kharashī 91/593–594 ; al-Mawwāq à partir de 21611/989 ; ʿUlaysh à partir de 21614/640.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 318)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ (28 fiches et synthèse ; 28 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.103 | glossaire-p3.js v2.105 | saw-01-p1.js v1.3 figé
Quiz : A 2 152 | B 2 152 | C 2 151 | D 2 150 ; dernière réponse : A
Anomalies : dernier n° 1855 (n° 1717 annulé) ; prochain n° = 1856 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 319 = saw-01-02-01 à -05 (5 fiches), Mawāhib t. 2, p. 396–403, dans saw-01-p2.js
Textes attendus : aucun (lecture sur Shamela)
```
