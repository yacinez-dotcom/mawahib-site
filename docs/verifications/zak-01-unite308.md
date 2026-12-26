# Rapport de vérification — unité 308 (2026-12-26) : fin du faṣl zak-01-07, synthèse et audit

**Unité :** fiches zak-01-07-42, -43, -43b, -43c (4 fiches) et synthèse zak-01-07-syn (tableau des 70 règles, quiz de 10 questions), à la suite dans `zak-01-p11.js`. **Le faṣl zak-01-07 (à qui l'on donne la zakât, et comment) est terminé.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 364 (Shamela 569, page 914). Segments sans « ص » : 43b, 43c.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 503–504 (Shamela 21604, pages 502–503).
**Témoins :** al-Kharashī et al-ʿAdawī (91/580–581) ; al-Mawwāq (21611/944, 958–959) ; ʿUlaysh (21614/621–623).

**Fichiers :**
- `data/lecons/zak/zak-01-p11.js` v1.3 (≈ 152 Ko) ; figé, l'unité suivante de leçons ouvre `zak-01-p12.js` ;
- `data/glossaire-p3.js` v2.97 (2 termes : إِمَامٌ عَدْلٌ، جِنَايَة) ; ≈ 185 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite308\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 4 fiches
1. **Traçabilité** : 18 fragments arabes cherchés par empreintes dans les pages lues : 18 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** : muʿtamad confirmé pour les quatre ; rājiḥ : 43b (Ibn Yūnus) ; tarjīḥ d'al-Ḥaṭṭāb : aucun. `haram` 2 (42, 43b), `wajib` 2 (43, 43c).
3. **Époque** : 42 et 43 portent « règle ancienne, liée aux gouvernants » et une alerte ; 43b porte « droit ancien ».
4. **Divergences** : 43 : l'autorité juste pour la zakât, injuste ailleurs ; 43c : ce qui attend en cas de besoin (al-Kharashī : tout ; al-Dasūqī : l'argent resté au pays).
5. **Calculs** relus : 6 000/40 = 150 ; 1 000/40 = 25 ; 10 − 6 = 4 ; 20 − 15 = 5.

## Audit de fin de faṣl
- **Plan et fiches** : 70 segments, 70 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart).
- **Renvois** : aucun vers une fiche absente ; les renvois internes au faṣl ont été relus avec leur contexte.
- **Anomalies du faṣl** : n° 1757 à 1802. **Quatre n'étaient pas citées dans leur fiche** ; corrigé : n° 1767 (31c), 1771 (41b), 1762 (43b), 1772 (43c). Toutes sont maintenant citées au moins une fois. Sans effet sur les règles.
- **Alertes en attente** : les 8 restent ouvertes ; aucune ne vient de ce faṣl.
- **Statuts du faṣl** : `wajib` 34, `mubah` 23, `haram` 6, `makruh` 4, `mandub` 3.
- **Muʿtamad** : confirmé pour 68 fiches, parfois en partie (31b, 36b, 41b) ; différent de Khalīl en 12c ; partagé en 34.
- **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 05, 10, 15, 16, 20, 21, 38.
- **Quiz du faṣl** : 293 questions (synthèse comprise), aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit est un contrôle de cohérence entre les fichiers. Les citations n'ont pas été recherchées de nouveau dans les textes ; elles l'ont été unité par unité (299 à 308).

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 01 ; 05 ; 16b ; 22 ; 30 ; 31b ; 35 ; 38 ; 41 ; 40b.

## Anomalies
Aucune nouvelle. Dernier n° employé : 1802 (n° 1717 annulé), soit 1 801 anomalies ; prochain n° = 1803. Non résolus : 54, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p11.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 101 termes.
- `quizstat.js` (tout le cours) : A 2 094 | B 2 094 | C 2 094 | D 2 095. Unité 308 : 26 questions ; première réponse : C (la dernière de l'unité 307 était D) ; dernière : B ; aucune position répétée. Les 26 réponses désignées ont été relues.
- Contrôle du site : 2 025 fiches de règles chargées, erreurs 0, anomalies 0 ; rendu des 71 pages du faṣl (70 fiches et la synthèse) : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
4 fiches `verifie` et synthèse faite. Faṣl zak-01-07 terminé.

## Suite
Prochaine unité : 309 = squelette du faṣl zak-01-08 (la zakât al-fitr, 19 lemmes annoncés). Source : Mawāhib t. 2, p. 364–377 (Shamela 569/914–927) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 504 (21604/503) ; al-Kharashī à partir de 91/581 ; al-Mawwāq à partir de 21611/959 ; ʿUlaysh à partir de 21614/623. `plan-p3.js` fait ≈ 183 Ko : mesurer avant d'ajouter, et ouvrir `plan-p4.js` au besoin.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 308)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -07 ✓ (-07 : 70 fiches et synthèse) | zak-01-08 : squelette à faire
Données : plan-p3.js v1.20 | manifeste.js v1.100 | glossaire-p3.js v2.97 | zak-01-p1 à -p11 figés (p11 v1.3)
Quiz : A 2 094 | B 2 094 | C 2 094 | D 2 095 ; dernière réponse : B
Anomalies : dernier n° 1802 (n° 1717 annulé) ; prochain n° = 1803 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 309 = squelette de zak-01-08, Mawāhib t. 2, p. 364–377
Textes attendus : aucun (lecture sur Shamela)
```
