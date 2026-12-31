# Rapport de vérification — unité 372 (2026-12-31) : qui est compté comme habitant de La Mecque, les autres conditions de la bête

**Unité :** fiches haj-01-05-22 à -29 (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 57–59 (Shamela 569, pages 1166–1168).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 29–30 (Shamela 21604, pages 579–580).
**Témoins :** al-Kharashī et al-ʿAdawī (91/665–666) ; al-Mawwāq (21611/1154–1158) ; ʿUlaysh (21614/761–763) ; at-Tawḍīḥ (14442/1038, 1041–1044).

**Fichiers :**
- `data/lecons/haj/haj-01-p6.js` v1.0 (nouveau : `haj-01-p5.js` aurait dépassé 200 Ko ; il reste en v1.3, désormais figé) ;
- `data/manifeste.js` v1.118 (ajout de ce fichier) ;
- inchangés : le code, le plan, le glossaire (tous les termes étaient déjà définis).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite372\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : toutes les citations retrouvées dans les pages lues (une corrigée : 29, « وَأَمَّا » au lieu de « أَمَّا »). Les autres fragments sont des lectures proposées, présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr pour 28 et 29.
3. **24** : al-Ḥaṭṭāb lit une situation nouvelle ; al-Dardīr et ʿUlaysh la relient à la fiche 23. Même règle. Signalé.
4. **25** : « recommandé dans tous les cas » retenu par al-Dardīr et al-Kharashī ; réserve d'al-Misnāwī, rapportée par al-Dasūqī, signalée dans la fiche.
5. **29** : exception d'Aboū Mouḥammad (pays trop lointain) acceptée par Ibn ʿArafa et al-Ḥaṭṭāb, absente du texte de Khalīl. Signalée.
6. **Statuts juridiques** : `wajib` 6 (23, 24, 26 à 29), `mubah` 1 (22), `mandub` 1 (25). Muʿtamad confirmé pour les huit.

## Anomalies (10 nouvelles)
- 2235 (22) : Mawāhib 569/1166 « طَلَب إقَامَتَهُ » ; lire « طَالَتْ إقَامَتُهُ » (91/665). Résolue. Le sens change.
- 2236 (22) : Mawāhib 569/1166 « أَوْ خَرَجَ » ; lire « وَخَرَجَ » (même page). Résolue. Le sens change.
- 2237 (24) : al-Mawwāq 21611/1155 « وَطِئَهَا » ; lire sans doute « اسْتَوْطَنَهَا ». Résolue par le contexte. Le sens change.
- 2238 (25) : Mawāhib 569/1166 « وَإِنْ أَقَامَ … وَلَا دَمَ عَلَيْهِ » ; lire « وَإِنْ أَقَامَ بِغَيْرِهَا أَكْثَرَ … وَعَلَيْهِ الدَّمُ » (21604/579 ; 91/666). Résolue. Le sens s'inverse.
- 2239 (25) : al-Mawwāq 21611/1156 « يَوْمَ الْمُتْعَةِ » ; lire « بِدَمِ الْمُتْعَةِ » (569/1167). Résolue. Le sens change.
- 2240 (25) : al-Mawwāq 21611/1156, « إنْ كَانَ » manque (569/1167). Résolue. Le sens change.
- 2241 (26) : al-ʿAdawī 91/666 « بِحَضَرٍ » ; lire « بِحَصْرٍ ». Résolue par le contexte. Le sens change.
- 2242 (27) : ʿUlaysh 21614/763 « فَإِنْ عَادَ لَهُ بَعْدَهُ » ; « بَعْدَهُ » en trop (suite de la page ; 21604/580). Résolue. Le sens s'inverse.
- 2243 (29) : ʿUlaysh 21614/763 « أَفْقَهَ » ; lire « أُفُقُهُ » (91/666). Résolue. Le sens change.
- 2244 (29) : al-Mawwāq 21611/1158 « لَا أَنْ يَكُونَ » ; lire « إلَّا أَنْ يَكُونَ » (21611/1154). Résolue. Le sens s'inverse.

Citées aussi : 2136 à 2138. Dernier n° 2244 (n° 1717 annulé), soit 2 243 anomalies ; prochain n° = 2245. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p6.js, manifeste.js : OK. `verif.js` (haj) : erreurs 0 ; 2 200 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 447 | B 2 446 | C 2 446 | D 2 447. Unité 372 : 24 questions, aucune position répétée deux fois de suite ; dernière réponse : C.
- Contrôle du site : 2 417 fiches chargées, erreurs 0, anomalies 0 ; rendu des 31 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 25 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 373 = fiches haj-01-05-30 à -32, synthèse et contrôle de toute la partie haj-01-05. Sources : Mawāhib t. 3, p. 59–64 (569/1168–1173) ; al-Dardīr t. 2, p. 30 (21604/580) ; al-Kharashī à partir de 91/666 ; al-Mawwāq (21611/1158–1160) ; ʿUlaysh (21614/763–764) ; at-Tawḍīḥ (14442/1043, 1045 et suivantes).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 372)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -04 ✓ (114 fiches) | haj-01-05 : 31 fiches sur 34 | haj-01-06 : plan ✓
Données : plan-p5.js v1.5 | manifeste.js v1.118 | glossaire-p4.js v1.17 | haj-01-p6.js v1.0
Quiz : A 2 447 | B 2 446 | C 2 446 | D 2 447 ; dernière réponse : C
Anomalies : dernier n° 2244 (n° 1717 annulé) ; prochain n° = 2245 ; alertes en attente : 8
Prochaine unité : 373 = haj-01-05-30 à -32, synthèse et contrôle de la partie
Textes attendus : aucun (lecture sur Shamela)
```
