# Rapport de vérification — unité 371 (2026-12-31) : quand il est trop tard, le rasage, la troisième façon et sa bête

**Unité :** fiches haj-01-05-16 à -21b (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 51–57 (Shamela 569, pages 1160–1166).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 28–29 (Shamela 21604, pages 578–579).
**Témoins :** al-Kharashī et al-ʿAdawī (91/664–665) ; al-Mawwāq (21611/1149–1154) ; ʿUlaysh (21614/760–761) ; at-Tawḍīḥ (14442/1035–1041).

**Fichiers :**
- `data/lecons/haj/haj-01-p5.js` v1.3 ;
- `data/plan-p5.js` v1.5 : titre de haj-01-05-19 corrigé, repère de haj-01-05-21b corrigé ;
- `data/glossaire-p4.js` v1.17 (3 termes : le rasage, ceux qui vivent à La Mecque, Dhou Ṭouwā) ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite371\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Corrections du plan
- **haj-01-05-19** : le titre disait « on peut commencer un pèlerinage à part ». C'est valable, mais pas permis (al-Dasūqī, al-Kharashī, al-Ḥaṭṭāb). Nouveau titre : « Commencer son pèlerinage après les trajets, sans s'être rasé : valable, mais pas permis ».
- **haj-01-05-21b** : le plan le disait absent du « ص » de Mawāhib. Il y est (t. 3, p. 55–56), coupé par un changement de page. Le n° 2135 ne porte plus que sur les variantes des témoins.

## Contrôles des 7 fiches
1. **Traçabilité** : toutes les citations retrouvées dans les pages lues. Celle d'al-Dardīr (20) commence au bas de la page 578 et finit en haut de la page 579. Les autres fragments sont des lectures proposées, présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr pour 17 (l'ajout est valable), 18 (rien à rattraper), 21 (troisième rang) et 21b (l'habitant de La Mecque).
3. **19** : statut `haram` d'après « لَا يَجُوزُ » et la remarque d'al-ʿAdawī ; signalé dans l'alerte.
4. **21** : plusieurs ʿoumras, une seule bête : an-Nawādir suivi contre ash-Shāmil. Signalé.
5. **Statuts juridiques** : `mubah` 2 (16, 21), `makruh` 2 (17, 18), `haram` 2 (19, 20), `wajib` 1 (21b). Muʿtamad confirmé pour les sept.

## Anomalies (10 nouvelles)
- 2225 (18) : Mawāhib 569/1163 « بَعْدَ أَنْ يَرْكَعَ » ; lire « قَبْلَ » (569/1162 ; 14442/1036). Résolue. Le sens s'inverse.
- 2226 (18) : Mawāhib 569/1162 « عَلَى عُمْرَةٍ عَلَى حَجٍّ » ; lire sans doute « أَوْ عَلَى حَجٍّ ». Résolue par le contexte. Le sens change.
- 2227 (18) : Mawāhib 569/1163 « أَمْ ذَلِكَ إذَا » ; lire « أَمْ لَا؟ وَذَلِكَ إذَا ». Résolue par le contexte. Le sens change.
- 2228 (18) : Mawāhib 569/1163 « أَسَاءَ » ; lire « فَسَدَ » (14442/1037). Résolue. Le sens change.
- 2229 (19) : Mawāhib 569/1163 « لَا أَنَّهُ لَا يَجُوزُ » ; second « لَا » en trop. Résolue par le contexte. Le sens s'inverse.
- 2230 (19) : ʿUlaysh 21614/760 « بَعْدَ جَوَازِهِ » ; lire « بِعَدَمِ جَوَازِهِ ». Résolue par le contexte. Le sens s'inverse.
- 2231 (21) : Mawāhib 569/1164 « دَمَانِ لِتَمَتُّعِهِ وَدَمٌ » ; lire « دَمَانِ، دَمٌ لِتَمَتُّعِهِ وَدَمٌ » (14442/1040). Résolue. Le sens change.
- 2232 (21b) : Mawāhib 569/1165 « الْحَجُوقَيْنِ » ; lire « الْحَجُونَيْنِ » (91/665). Résolue.
- 2233 (21b) : Mawāhib 569/1165 « لَمْ يَفْدِهِ » ; lire « لَمْ يُفِدْهُ ». Résolue par le contexte. Le sens change.
- 2234 (21b) : al-Dasūqī 21604/579 « مِنْهَا الْمُقْبِرَةُ مَكَّةَ » ; lire « إلَى مَقْبَرَةِ مَكَّةَ » (569/1165). Résolue. Le sens change.

Citées aussi : 2134, 2135. Dernier n° 2234 (n° 1717 annulé), soit 2 233 anomalies ; prochain n° = 2235. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p5.js, plan-p5.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 200 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 441 | B 2 440 | C 2 440 | D 2 441. Unité 371 : 21 questions, aucune position répétée deux fois de suite ; dernière réponse : C.
- Contrôle du site : 2 409 fiches chargées, erreurs 0, anomalies 0 ; rendu des 23 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 18 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 372 = fiches haj-01-05-22 à -29 (qui est compté comme habitant de La Mecque ; les autres conditions de la bête). Sources : Mawāhib t. 3, à partir de la p. 57 (569/1166) ; al-Dardīr t. 2, à partir de la p. 29 (21604/579) ; al-Kharashī à partir de 91/665 ; al-Mawwāq à partir de 21611/1154 ; ʿUlaysh à partir de 21614/761 ; at-Tawḍīḥ (14442/1041 et suivantes).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 371)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -04 ✓ (114 fiches) | haj-01-05 : 23 fiches sur 34 | haj-01-06 : plan ✓
Données : plan-p5.js v1.5 | manifeste.js v1.117 | glossaire-p4.js v1.17 | haj-01-p5.js v1.3
Quiz : A 2 441 | B 2 440 | C 2 440 | D 2 441 ; dernière réponse : C
Anomalies : dernier n° 2234 (n° 1717 annulé) ; prochain n° = 2235 ; alertes en attente : 8
Prochaine unité : 372 = haj-01-05-22 à -29
Textes attendus : aucun (lecture sur Shamela)
```
