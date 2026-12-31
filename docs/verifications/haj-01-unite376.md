# Rapport de vérification — unité 376 (2026-12-31) : l'impureté vue après, le doute, les galeries, les tours de l'arrivée

**Unité :** fiches haj-01-06-16 à -22 (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 79–84 (Shamela 569, pages 1188–1193).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 33–34 (Shamela 21604, pages 583–584).
**Témoins :** al-Kharashī et al-ʿAdawī (91/670–671) ; al-Mawwāq (21611/1166, 1170–1175) ; ʿUlaysh (21614/769–772) ; at-Tawḍīḥ (14442/1058–1059, 1066–1067, 1069–1070).

**Fichiers :**
- `data/lecons/haj/haj-01-p7.js` v1.0 (nouveau ; `haj-01-p6.js` v1.3 est figé, ≈ 166 Ko) ;
- `data/manifeste.js` v1.119 ;
- `data/glossaire-p4.js` v1.20 (1 terme : être pressé par le temps avant ʿArafa) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite376\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : les citations arabes des quiz et des avis retenus ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **16** : à qui attribuer « il refait les deux rakʿas » ? Al-Ḥaṭṭāb : Ibn al-Qāsim ; al-Lakhmī (par al-Mawwāq) : Ibn al-Mawwāz. Signalé dans la fiche.
3. **17** : croire quelqu'un d'autre : à condition qu'il tourne avec toi (al-Bannānī, al-Dasūqī, al-ʿAdawī), contre ʿAbd al-Bāqī.
4. **18** : la bête. Khalīl : non ; al-Ḥaṭṭāb (« الظَّاهِرَ وُجُوبُ الدَّمِ »), al-Dardīr et al-ʿAdawī : oui. La fiche suit l'avis retenu. Non repris : le désaccord sur l'obligation de refaire des tours faits en plus (al-Dasūqī et ʿUlaysh). La mosquée d'aujourd'hui n'est pas dans les sources : la fiche ne tranche pas.
5. **19** : obligatoire (mashhūr, d'après al-Kharashī), contre « sunna » et « pilier ». Oubli : pas de bête (mashhūr, d'après Khalīl).
6. **22** : celui qui était pressé et a tout fait quand même ne doit rien (al-Ḥaṭṭāb, al-Kharashī, al-Dasūqī).
7. **Statuts juridiques** : `wajib` 6, `mandub` 1 (16). Muʿtamad confirmé pour les sept, dont un contre la lettre de Khalīl (18, pour la bête). Mashhūr : 19, 22.

## Anomalies (10 nouvelles)
- 2280 (17) : Mawāhib 569/1189 « فَلِيُعِدْ » ; lire « فَلْيَعُدْ ». Résolue par le contexte. Le sens change.
- 2281 (17) : Mawāhib 569/1189 « قَلِيلُهُ عَنْهُ » ; lire « فَلْيَلْهُ عَنْهُ ». Résolue par le contexte. Le sens change.
- 2282 (18) : Mawāhib 569/1190 « فِي الْمَقَامِ » ; lire « كَالْمَقَامِ » (même page). Résolue. Le sens change.
- 2283 (18) : at-Tawḍīḥ 14442/1070 « شَهَّرَ الْمُصَنِّفُ الْإِجْزَاءَ » ; lire « عَدَمَ الْإِجْزَاءِ » (569/1190). Résolue. Le sens s'inverse.
- 2284 (18) : ʿUlaysh 21614/770 « الْحَرُّ » ; lire « لِحَرٍّ » (91/670). Résolue. Le sens change.
- 2285 (19) : al-Dasūqī 21604/584 « بِعَرَفَةَ » ; lire « قَبْلَ عَرَفَةَ ». Résolue par le contexte. Le sens change.
- 2286 (20) : Mawāhib 569/1192, le nom d'Ashhab manque (14442/1059). Résolue. Nom.
- 2287 (22) : al-Dasūqī 21604/584 « وَإِلَّا قَدَّمَ » ; lire « وَإِلَّا فَدَمٌ » (91/671). Résolue. Le sens change.
- 2288 (22) : Mawāhib 569/1193 « لِآخِرِ إفَاضَتِهِ » ; lire « لِإِثْرِ ». Résolue par le contexte. Le sens change.
- 2289 (22) : al-Mawwāq 21611/1174 « مِنْ عَرَفَاتٍ » ; lire « إلَى عَرَفَاتٍ ». Résolue par le contexte. Le sens change.

Citées aussi : 2146, 2147, 2148. Dernier n° 2289 (n° 1717 annulé), soit 2 288 anomalies ; prochain n° = 2290. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p7.js, manifeste.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 207 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 467 | B 2 468 | C 2 468 | D 2 468. Unité 376 : 21 questions ; aucune répétition de place, y compris entre p6 et p7 ; dernière réponse : B.
- Contrôle du site : 2 442 fiches chargées, erreurs 0, anomalies 0 ; rendu des 22 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 18 regardée à l'écran (haut de page).

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 377 = haj-01-06, à partir de la fiche 23 (les sept trajets entre Ṣafā et Marwa), jusqu'à la fin de la partie si possible (29b), puis synthèse. Sources : Mawāhib t. 3, à partir de la p. 84 (569/1193) ; al-Dardīr t. 2, à partir de la p. 34 (21604/584) ; al-Kharashī à partir de 91/671 ; al-Mawwāq à partir de 21611/1175 ; ʿUlaysh à partir de 21614/772.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 376)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -05 ✓ (148 fiches) | haj-01-06 : 01 à 22 ✓ (22/31)
Données : plan-p5.js v1.5 | manifeste.js v1.119 | glossaire-p4.js v1.20 | haj-01-p6.js v1.3 | haj-01-p7.js v1.0
Quiz : A 2 467 | B 2 468 | C 2 468 | D 2 468 ; dernière réponse : B
Anomalies : dernier n° 2289 (n° 1717 annulé) ; prochain n° = 2290 ; alertes en attente : 8
Prochaine unité : 377 = haj-01-06, à partir de la fiche 23
Textes attendus : aucun (lecture sur Shamela)
```
