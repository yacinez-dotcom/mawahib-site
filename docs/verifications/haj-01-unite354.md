# Rapport de vérification — unité 354 (2026-12-31) : le voyage de la femme

**Unité :** fiches haj-01-02-12 à -14 (3 fiches, environ 10 pages de source).
**Source :** Mawāhib al-Jalīl, t. 2, p. 518–528 (Shamela 569, pages 1068–1078).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 8–10 (Shamela 21604, pages 558–560).
**Témoins :** al-Kharashī et al-ʿAdawī (91/640–641) ; al-Mawwāq (21611/1090–1093) ; ʿUlaysh (21614/719–721).

**Fichiers :**
- `data/lecons/haj/haj-01-p1.js` v1.4 (≈ 178 Ko) : proche de la limite de 200 Ko ; la suite ira dans un nouveau fichier `haj-01-p2.js` ;
- `data/glossaire-p4.js` v1.4 (1 terme : ذُو مَحْرَمٍ ; le terme مَحْرَم existant est défini du point de vue de l'homme, il n'a pas été utilisé ici) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite354\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 3 fiches
1. **Traçabilité** : 27 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 13, la comparaison avec le départ d'un pays ennemi et le cas du retour ont été précisés ; 14, une explication de quiz disait trop (« tous les avis sont respectés »).
3. **Statuts** : mashhūr : 13 (Khalīl, al-Manāsik, par al-Mawwāq ; at-Tawḍīḥ). Rājiḥ : 14. 12 : statut non précisé pour les avis cités. Muʿtamad confirmé pour les trois.
4. **Tarjīḥ d'al-Ḥaṭṭāb** : 12, 13.
5. **Divergences** : 12, 13, 14.
6. **Statuts juridiques** : `wajib` 2, `mubah` 1 (14).
7. **Silences signalés** : 12 (avion, cabines), 13 et 14 (agences, règles officielles du moment). **Choix de rédaction signalés** : 12 (exemple), 14 (conseil de prudence).
8. **Non repris** : 13 (l'esclave de la femme, le voyage de l'enfant sous tutelle, la personne intersexe, la veuve ou la divorcée en cours de route, la durée exacte du voyage visé, la condition que la voyageuse soit elle-même digne de confiance, l'exception discutée pour la femme âgée).

## Anomalies (8 nouvelles)
- 2028 (12) : Mawāhib 569/1068 « فِي الْبَرِّ » ; lire « فِي الْبَحْرِ ». Résolue par le contexte.
- 2029 (12) : al-Mawwāq 21611/1090 « وَمَا حَوْلَهَا أَقْرَبُ مِنْهَا » ; lire « وَمَا قَرُبَ مِنْهَا » (569/1069). Résolue.
- 2030 (13) : Mawāhib 569/1074, phrase du 6e point passée dans le 4e. Résolue par le contexte.
- 2031 (13) : Mawāhib 569/1074 « يَعْرِضُ » ; lire « بِفَرْضٍ ». Résolue par le contexte.
- 2032 (13) : ʿUlaysh 21614/720 « الْوَفْدِ » ; lire « الْوَغْدِ » (21604/559, 569/1072). Résolue.
- 2033 (13) : al-Dasūqī 21604/559 « خِيفَ » ; lire « خَفَّ » (91/641). Résolue. Le sens s'inverse.
- 2034 (14) : Mawāhib 569/1077 « بِغَيْرِ الْفَاءِ » ; lire « الْأَلِفِ ». Résolue par le contexte.
- 2035 (14) : al-Mawwāq 21611/1092 « حَدِّ الْجِنْسَيْنِ » ; lire « أَحَدِ » (569/1077). Résolue.

Citées aussi : 1971 (12), 1972 (13). Dernier n° 2035 (n° 1717 annulé), soit 2 034 anomalies ; prochain n° = 2036. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p1.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 167 termes.
- `quizstat.js` (tout le cours) : A 2 357 | B 2 353 | C 2 350 | D 2 348. Unité 354 : 10 questions ; dernière réponse : B. Les 10 réponses désignées ont été relues.
- Contrôle du site : 2 301 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 13 regardée à l'écran.

## Verdict
3 fiches `verifie`.

## Suite
Prochaine unité : 355 = haj-01-02-15 à -19 (5 fiches), dans `haj-01-p2.js` (nouveau, à déclarer dans le manifeste) ; la synthèse et l'audit de la partie suivront, dans la même unité si la taille le permet. Sources : Mawāhib t. 2, p. 528–546 (569/1078–1096) ; al-Dardīr / al-Dasūqī t. 2, p. 10 (21604/560) ; al-Kharashī à partir de 91/641 ; al-Mawwāq à partir de 21611/1093 ; ʿUlaysh à partir de 21614/721. À citer : 1973 (16).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 354)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 : 15 fiches sur 20 | haj-01-03 : plan ✓
Données : plan-p5.js v1.0 | manifeste.js v1.113 | glossaire-p4.js v1.4 | haj-01-p1.js v1.4
Quiz : A 2 357 | B 2 353 | C 2 350 | D 2 348 ; dernière réponse : B
Anomalies : dernier n° 2035 (n° 1717 annulé) ; prochain n° = 2036 ; alertes en attente : 8
Prochaine unité : 355 = haj-01-02-15 à -19
Textes attendus : aucun (lecture sur Shamela)
```
