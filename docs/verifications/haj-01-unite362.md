# Rapport de vérification — unité 362 (2026-12-31) : les témoins, l'héritier de l'envoyé, ce que reçoit le défunt ; fin de haj-01-03

**Unité :** fiches haj-01-03-37 à -39 (3 fiches), synthèse haj-01-03-syn (10 questions), audit de la partie.
**Source :** Mawāhib al-Jalīl, t. 3, p. 6–7 (Shamela 569, pages 1115–1116).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 20–21 (Shamela 21604, pages 570–571).
**Témoins :** al-Kharashī et al-ʿAdawī (91/652–653) ; al-Mawwāq (21611/1120–1122) ; ʿUlaysh (21614/742–743) ; at-Tawḍīḥ (14442/994, 1008).

**Fichiers :**
- `data/lecons/haj/haj-01-p3.js` v1.3 (≈ 164 Ko, désormais figé) ;
- inchangés : le code, le plan, le manifeste, le glossaire (tous les termes étaient déjà définis).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite362\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 3 fiches et de la synthèse
1. **Traçabilité** : 30 fragments arabes relevés par l'outil. Les citations des trois fiches ont été retrouvées dans les pages lues. Celles de la synthèse viennent des fiches déjà contrôlées. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : aucun mashhūr donné dans ces passages. Muʿtamad confirmé pour les trois.
3. **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
4. **Statuts juridiques** : `mubah` 2 (37, 38), `wajib` 1 (39 : l'obligation demeure).
5. **Divergences principales** : 37 (le serment de celui qui n'est pas payé) ; 39 (pour qui ce pèlerinage est compté ; sens de « la récompense des invocations »).
6. **39** : le hadith du père âgé est résumé d'après al-Mawwāq, avec la réponse qu'il rapporte ; la fiche dit que d'autres écoles ont un avis différent.
7. **Silences signalés** : 37 (photos, attestations d'agence).

## Audit de la partie haj-01-03
- **Plan et fiches** : 47 segments, 47 fiches, toutes `verifie`, dans le même ordre ; titres et matn identiques au plan, termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** entre fiches de la partie : aucun renvoi cassé.
- **Anomalies** : n° 1974 à 1996 (plan) et 2047 à 2114, toutes citées dans leur fiche.
- **Statuts** : `wajib` 33, `haram` 6, `mubah` 6, `makruh` 2. **Mashhūr** : 01, 05, 08, 09, 18, 28, 29, 35b (d'autres mentions dans les commentaires des fiches).
- **Muʿtamad** : confirmé pour 45, dont deux contre la lettre de Khalīl (27b, 27c) ; non départagé pour 2 (26, 32).
- **Tarjīḥ** : 03, 04, 06, 08, 10, 12b, 13, 15, 16, 22 à 27b (sauf 27c), 32, 34, 36.
- **Quiz** : 151 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Correction** : 35b, alerte n° 2109 complétée : ʿUlaysh (21614/742), lu pendant cette unité, attribue bien à Ashhab l'avis suivi par Khalīl.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités 356 à 361.

## Anomalies (5 nouvelles)
- 2110 (37) : Mawāhib 569/1115 « فَلَا شَيْءَ لَهُ يَثْبُتُ » ; lire « حَتَّى يَثْبُتَ ». Résolue par le contexte. Le sens change.
- 2111 (38) : Mawāhib 569/1115 « إذَا مَاتَ أَوْ كَانَتْ » ; lire « إذَا مَاتَ وَكَانَتْ » (règle de ʿUlaysh, 21614/743). Résolue par le contexte. Le sens change.
- 2112 (38) : Mawāhib 569/1116 « وَلَا يَجْتَرِئُ » ; lire « وَلَا يَجْتَزِئُ » (même règle, 91/653, 21614/743). Résolue par le contexte. Le sens change.
- 2113 (38) : Mawāhib 569/1116 « الْمُسْتَأْجَرُ » ; lire « الْمُسْتَأْجِرُ » : l'autre est mort. Résolue par le contexte. Le sens s'inverse.
- 2114 (39) : al-Mawwāq 21611/1121 « وَقَالَ خَلِيلٌ » ; d'après Sanad (569/1116), c'est l'avis d'Abū Ḥanīfa. Résolue d'après Mawāhib.

Cités aussi : 1995 (37), 1996 (39). Dernier n° 2114 (n° 1717 annulé), soit 2 113 anomalies ; prochain n° = 2115. Non résolues : 64, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p3.js : OK. `verif.js` (haj) : erreurs 0 ; 2 175 termes.
- `quizstat.js` (tout le cours) : A 2 396 | B 2 396 | C 2 396 | D 2 396. Unité 362 : 19 questions ; dernière réponse : B.
- Contrôle du site : 2 353 fiches chargées, erreurs 0, anomalies 0 ; rendu des 48 pages de haj-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
3 fiches et 1 synthèse `verifie`. Partie haj-01-03 complète.

## Suite
Prochaine unité : 363 = squelette de la suite de haj-01, à partir de « وَرُكْنُهُمَا الْإِحْرَامُ » (les piliers, le moment et le lieu où l'on entre en état de pèlerinage). Sources : Mawāhib t. 3, à partir de la p. 7 (569/1116) ; al-Dardīr t. 2, à partir de la p. 21 (21604/571) ; al-Kharashī à partir de 91/653 ; al-Mawwāq à partir de 21611/1122 ; ʿUlaysh à partir de 21614/744 ; Mukhtaṣar seul (11355/96 et suivantes). Prochaines fiches dans un nouveau fichier `haj-01-p4.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 362)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 ✓ (47 fiches) | suite de haj-01 : plan à faire
Données : plan-p5.js v1.3 | manifeste.js v1.115 | glossaire-p4.js v1.9 | haj-01-p3.js v1.3 figé
Quiz : A 2 396 | B 2 396 | C 2 396 | D 2 396 ; dernière réponse : B
Anomalies : dernier n° 2114 (n° 1717 annulé) ; prochain n° = 2115 ; alertes en attente : 8
Prochaine unité : 363 = squelette de la suite de haj-01
Textes attendus : aucun (lecture sur Shamela)
```
