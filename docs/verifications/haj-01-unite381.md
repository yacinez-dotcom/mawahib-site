# Vérification — unité 381 : bains, tenue, bête et prière avant l'entrée en pèlerinage (haj-01-08-01 à -07)

**Source :** Mawāhib al-Jalīl, t. 3, p. 101–105 (Shamela 569, pages 1210–1214).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 38–39 (Shamela 21604, pages 588–589).
**Témoins :** al-Kharashī et al-ʿAdawī (91/676–678) ; al-Mawwāq (21611/1188–1194) ; ʿUlaysh (21614/780–784) ; at-Tawḍīḥ (14442/1049–1053).

**Fichiers :**
- `data/lecons/haj/haj-01-p8.js` v1.0 (nouveau : p7 aurait dépassé 200 Ko ; p7 est figé en v1.3) ;
- `data/manifeste.js` v1.120 (ajout de p8) ;
- `data/glossaire-p4.js` v1.23 (2 termes : l'entaille de la bête, retirer ses vêtements cousus) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite381\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **02** : où retirer ses vêtements : à Dhou l-Ḥoulayfa (al-Dardīr) ou à Médine (correction rapportée par al-Dasūqī). Divergence signalée.
3. **03, 03b** : se frotter légèrement (al-Dardīr, avis retenu) ou verser seulement l'eau (la plupart des maîtres, d'après al-Ḥaṭṭāb). Moment du bain de ʿArafa : après midi (al-Dardīr) ou avant (cité par al-Ḥaṭṭāb). Divergences signalées.
4. **04** : la tenue est une sunna (al-Dardīr) ; objection rapportée par al-Dasūqī (seulement recommandée). Retirer le cousu est obligatoire.
5. **05** : muʿtamad contre l'ordre de Khalīl : la prière avant la bête (al-Dardīr, al-Dasūqī).
6. **05, l'entaille** : la bosse est nommée d'après 569/1298, dont seul le début a été lu ; signalé dans la fiche.
7. **Statuts juridiques** : `sunna` 4, `mandub` 3, `mubah` 1. Muʿtamad confirmé pour les 8.

## Anomalies (7 nouvelles)
- 2351 (02) : at-Tawḍīḥ 14442/1050 « عن ذي الحجة » ; lire « ذِي الْحُلَيْفَةِ ». Résolue par le contexte. Le sens change.
- 2352 (03) : Mawāhib 569/1213 « لِمَا هُوَ لِلطَّوَافِ » ; lire « إنَّمَا » (même page). Résolue. Même sens.
- 2353 (03) : at-Tawḍīḥ 14442/1052 « والرأي » ; lire « وَالرَّأْسِ » (même page). Résolue. Le sens change.
- 2354 (03b) : Mawāhib 569/1213 « وَلْيَنْظُرْ » ; lire « وَلْيَتَطَهَّرْ ». Résolue par le contexte. Le sens change.
- 2355 (04) : ʿUlaysh 21614/781 « الْمُحِيطِ » ; lire « الْمَخِيطِ » (569/1213). Résolue. Le sens change.
- 2356 (05) : Mawāhib 569/1214 « لِخَلِيلٍ الْهَدْيَ » ; lire « تَجْلِيلَ الْهَدْيِ » (91/677). Résolue. Le sens change.
- 2357 (05) : al-ʿAdawī 91/677 « بِشَعْرِهِ » ; lire « يُشْعِرُهُ » (569/1214). Résolue. Le sens change.

Citées aussi : 2314, 2315. Dernier n° 2357 (n° 1717 annulé), soit 2 356 anomalies ; prochain n° = 2358. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p8.js, glossaire-p4.js, manifeste.js : OK. `verif.js` (haj) : erreurs 0 ; 2 213 termes.
- `quizstat.js` (tout le cours) : A 2 491 | B 2 491 | C 2 491 | D 2 491. Unité 381 : 24 questions ; dernière réponse : B.
- Contrôle du site : 2 467 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 04 regardée à l'écran.

## Verdict
8 fiches `verifie`. Partie haj-01-08 : 8 fiches sur 19.

## Suite
Prochaine unité : 382 = haj-01-08-08 à -14 (partir, et dire « Me voici »). Sources : Mawāhib 569/1214–1216 ; al-Dardīr 21604/589–590 ; al-Kharashī 91/678.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 381)
```
Livre du pèlerinage : [█████████████░░░░░░░] 66 % (199 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -07 ✓ (187 fiches) | haj-01-08 : 8 sur 19 | haj-01-09 : plan ✓
Données : plan-p5.js v1.6 | manifeste.js v1.120 | glossaire-p4.js v1.23 | haj-01-p7.js v1.3 | haj-01-p8.js v1.0
Quiz : A 2 491 | B 2 491 | C 2 491 | D 2 491 ; dernière réponse : B
Anomalies : dernier n° 2357 (n° 1717 annulé) ; prochain n° = 2358 ; alertes en attente : 8
Prochaine unité : 382 = haj-01-08-08 à -14
Textes attendus : aucun (lecture sur Shamela)
```
