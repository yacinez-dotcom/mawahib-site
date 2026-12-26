# Rapport de vérification — unité 333 (2026-12-27) : fin de la partie saw-01-05, synthèse et audit

**Unité :** fiches saw-01-05-15, -15b, -15c, -15d (4 fiches) et synthèse saw-01-05-syn (tableau des 19 règles, quiz de 10 questions). **La partie saw-01-05 (ceux qui se sont crus autorisés à rompre ; ce qui n'oblige pas à rattraper) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 441–442 (Shamela 569, pages 991–992).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 533–534 (Shamela 21604, pages 532–533).
**Témoins :** al-Kharashī et al-ʿAdawī (91/612–613) ; al-Mawwāq (21611/1011–1012 et 1033–1034) ; ʿUlaysh (21614/669–670).

**Fichiers :**
- `data/lecons/saw/saw-01-p5.js` v1.2 (≈ 93 Ko) ; figé : la partie saw-01-06 ouvrira `saw-01-p6.js` ;
- `data/glossaire-p3.js` v2.116 (2 termes : إِحْلِيل, جَائِفَة) ; ≈ 194 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite333\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 4 fiches
1. **Traçabilité** : 19 fragments arabes, tous présents dans les pages lues ; la leçon « فِي إحْلِيلٍ » (n° 1842) a été constatée à la lecture (569/991). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 15, une phrase attribuée à Mālik remplacée par ce que dit Ibn al-Qāsim ; 15b, une allusion à la perfusion retirée de l'exemple, les textes n'en parlant pas ; 15d, une formule prêtée à Ibn al-Qāsim retirée.
3. **Segments sans « ص »** : 15b, 15c, 15d ; les fiches suivent al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 15, 15d. Muʿtamad confirmé pour les quatre ; en 15, le cas de la femme reste discuté, et la règle pratique ne vise que l'homme. `mubah` 3, `wajib` 1.
5. **Divergences** : 15 (la femme), 15b (Ibn al-Ḥājib), 15c, 15d.
6. **Choix de rédaction** : 15, 15c, 15d, mots simples et pudiques. 15 à 15c, les exemples invitent à se faire soigner ou à consulter.

## Audit de la partie saw-01-05
- **Plan et fiches** : 19 segments, 19 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé. 04, 08 et 10 annoncent la partie suivante (saw-01-06 : voyage et maladie).
- **Anomalies** : n° 1839 à 1842 (plan) et 1885 à 1889, toutes citées dans leur fiche.
- **Statuts** : `wajib` 15, `mubah` 4.
- **Muʿtamad** : confirmé pour les 19 ; contraire à Khalīl pour 03 (sens apparent) et 11 ; avec réserves pour 13. **Tarjīḥ d'al-Ḥaṭṭāb** : 03 à 09, 11, 11b, 12, 13.
- **Quiz** : 67 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations des unités 331 et 332 n'ont pas été recherchées de nouveau.

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01, 02, 05, 07, 08, 10, 11, 11b, 12, 14, 15d.

## Anomalies (1 nouvelle)
- 1889 (15d) : ʿUlaysh 21614/669 « هَلْ بَعْدَ النَّزْعِ جِمَاعًا » ; lire « يُعَدُّ », d'après al-Dasūqī (21604/533). Résolue.

Citée aussi : 1842 (15). Dernier n° 1889 (n° 1717 annulé), soit 1 888 anomalies ; prochain n° = 1890. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p5.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 146 termes.
- `quizstat.js` (tout le cours) : A 2 239 | B 2 237 | C 2 236 | D 2 232. Unité 333 : 22 questions (12 + synthèse 10) ; dernière réponse : A. Les 22 réponses désignées ont été relues.
- Contrôle du site : 2 173 fiches chargées, erreurs 0, anomalies 0 ; rendu des 20 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
4 fiches et 1 synthèse `verifie`. Partie saw-01-05 close.

## Suite
Prochaine unité : 334 = début de saw-01-06. Sources : Mawāhib t. 2, à partir de la p. 442 (569/992) ; al-Dardīr / al-Dasūqī t. 1, p. 534 (21604/533) ; al-Kharashī 91/613 ; al-Mawwāq 21611/1034 ; ʿUlaysh 21614/670. Ouvrir `saw-01-p6.js` (et l'inscrire au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 333)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -05 ✓ | bāb saw-01 : 122 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.107 | glossaire-p3.js v2.116 | saw-01-p1.js v1.5, p2, p3 et p4 v1.3, p5 v1.2 figés
Quiz : A 2 239 | B 2 237 | C 2 236 | D 2 232 ; dernière réponse : A
Anomalies : dernier n° 1889 (n° 1717 annulé) ; prochain n° = 1890 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 334 = début de saw-01-06, Mawāhib t. 2, p. 442 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
