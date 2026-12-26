# Rapport de vérification — unité 322 (2026-12-26) : fin de la partie saw-01-02, synthèse et audit

**Unité :** fiches saw-01-02-14, -15, -15b, -16, -17, -18 (6 fiches) et synthèse saw-01-02-syn (tableau des 22 règles, quiz de 10 questions). **La partie saw-01-02 (ce qui est recommandé et ce qui est déconseillé au jeûneur) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 415–417 (Shamela 569, pages 965–967).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 517–519 (Shamela 21604, pages 516–518).
**Témoins :** al-Kharashī et al-ʿAdawī (91/597–599) ; al-Mawwāq (21611/999–1003) ; ʿUlaysh (21614/644–646).

**Fichiers :**
- `data/lecons/saw/saw-01-p2.js` v1.3 (≈ 121 Ko) ; figé : la partie saw-01-03 ouvrira `saw-01-p3.js` ;
- `data/glossaire-p3.js` v2.109 (1 terme : عِلْك) ; ≈ 191 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite322\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 27 fragments arabes cherchés dans le texte des pages lues : 27 trouvés ; l'un d'eux est à cheval sur deux pages (al-Mawwāq, 21611/1000–1001). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 16, le désaccord sur l'expiation exposé en entier, et une citation coupée au bon endroit ; 17, une phrase d'histoire ajoutée de mémoire retirée ; 15b, « je le jure » remplacé par « je le promets ».
3. **Segment sans « ص »** : 15b, non commenté par al-Ḥaṭṭāb à cet endroit ; la fiche suit al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 16 (Zarrūq) ; rājiḥ : 16 (le doute). Muʿtamad confirmé pour les six. Tarjīḥ d'al-Ḥaṭṭāb : 18. `makruh` 6.
5. **Divergences** : dans les six fiches. En 16, al-Ḥaṭṭāb et al-Dasūqī ne retiennent pas le même avis sur le trouble sans suite : les deux sont donnés.
6. **Choix de rédaction** : 16, mots simples et pudiques, l'alerte le dit ; le droit ancien n'est pas repris. 15 et 17, les exemples renvoient au dentiste ou au médecin.

## Audit de la partie saw-01-02
- **Plan et fiches** : 22 segments, 22 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi interne cassé. Deux visent des fiches prévues au plan mais pas encore écrites : saw-01-06-04 et saw-01-06-05 (depuis 03).
- **Anomalies** : n° 1827 à 1831 (plan) et 1856 à 1868, toutes citées dans leur fiche.
- **Statuts** : `mandub` 14, `makruh` 8.
- **Muʿtamad** : confirmé pour les 22 fiches ; 13c sous conditions. **Tarjīḥ d'al-Ḥaṭṭāb** : 01, 02, 06, 07, 08, 18.
- **Quiz** : 88 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations n'ont pas été recherchées de nouveau ; elles l'ont été unité par unité (319 à 322).

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01 ; 02 ; 03 ; 04 et 06 ; 08 ; 10 et 10b ; 12 ; 13b et 13c ; 15 ; 18.

## Anomalies (3 nouvelles)
- 1866 (14) : Mawāhib 569/965, an-Nawādir : « وَيَذُوقُ الصَّائِمُ » ; il manque sans doute « لَا », d'après la Mudawwana citée par al-Mawwāq. Résolue d'après le contexte.
- 1867 (17) : Mawāhib 569/966 « فَإِنِ احْتَجَّ أَحَدٌ » → « اِحْتَجَمَ », d'après al-Mawwāq (21611/1002). Résolue.
- 1868 (17) : distinction entre malade et bien-portant attribuée à al-Ḥaṭṭāb par al-Dasūqī et al-ʿAdawī ; absente de ce passage. La fiche donne les deux textes. Résolue.

Citées aussi : 1830 (15), 1831 (15b). Dernier n° 1868 (n° 1717 annulé), soit 1 867 anomalies ; prochain n° = 1869. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 136 termes.
- `quizstat.js` (tout le cours) : A 2 174 | B 2 174 | C 2 174 | D 2 171. Unité 322 : 30 questions (20 + synthèse 10) ; dernière réponse : A. Les 30 réponses désignées ont été relues.
- Contrôle du site : 2 101 fiches chargées, erreurs 0, anomalies 0 ; rendu des 23 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
6 fiches et 1 synthèse `verifie`. Partie saw-01-02 close.

## Suite
Prochaine unité : 323 = début de saw-01-03. Sources : Mawāhib t. 2, à partir de la p. 417 (569/967) ; al-Dardīr / al-Dasūqī t. 1, p. 519 (21604/518) ; al-Kharashī 91/599 ; al-Mawwāq 21611/1003 ; ʿUlaysh 21614/646. Ouvrir `saw-01-p3.js` (et l'inscrire au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 322)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 ✓ (22 fiches + synthèse) | bāb saw-01 : 50 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.104 | glossaire-p3.js v2.109 | saw-01-p1.js v1.4 figé | saw-01-p2.js v1.3 figé
Quiz : A 2 174 | B 2 174 | C 2 174 | D 2 171 ; dernière réponse : A
Anomalies : dernier n° 1868 (n° 1717 annulé) ; prochain n° = 1869 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 323 = début de saw-01-03, Mawāhib t. 2, p. 417 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
