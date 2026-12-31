# Rapport de vérification — unité 374 (2026-12-31) : les sept tours de la Kaʿba, et leurs premières conditions

**Unité :** fiches haj-01-06-01 à -07 (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 64–75 (Shamela 569, pages 1173–1184).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 30–32 (Shamela 21604, pages 580–582).
**Témoins :** al-Kharashī et al-ʿAdawī (91/667–669) ; al-Mawwāq (21611/1160–1166) ; ʿUlaysh (21614/764–767) ; at-Tawḍīḥ (14442/1060–1061, 1067–1068).

**Fichiers :**
- `data/lecons/haj/haj-01-p6.js` v1.2 ;
- `data/glossaire-p4.js` v1.19 (4 termes : la Pierre noire, le tour, le rebord, le Ḥijr) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite374\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : les citations arabes des fiches ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **01** : partir de la Pierre noire. Khalīl (Manāsik) et Sanad disent « sunna » ; al-Ḥaṭṭāb et al-Dardīr disent « obligatoire ». Même résultat : une bête pour celui qui est rentré. Tours en trop : la fiche suit al-Dasūqī (d'après al-Bājī), contre l'avis qui annule les tours.
3. **02** : impureté remarquée après les tours, avant les deux rakʿas : règle d'Ibn al-Qāsim. Ashhab et Ibn Rushd sont d'un autre avis (569/1177) ; non cités dans la fiche, car ce cas a sa propre fiche plus loin. Impureté remarquée pendant les tours : traitée plus loin aussi.
4. **05** : le rebord. Le désaccord est exposé. La dispense de retour pour celui qui est loin vient d'al-Ḥaṭṭāb ; al-Dasūqī et ʿUlaysh la reprennent, al-Dardīr n'en parle pas.
5. **06** : la règle suit l'avis retenu (tout le Ḥijr), contre la lettre de Khalīl (six coudées). Al-Ḥaṭṭāb dit lui-même avoir changé d'avis.
6. **07** : se redresser est obligatoire pour al-Dardīr et al-Kharashī ; les critiques (Ibn Rouchayd, Ibn Farḥoūn, al-Qabbāb) sont données.
7. **Statuts juridiques** : `fard` 1 (01), `wajib` 6. Muʿtamad confirmé pour les sept, dont un contre la lettre de Khalīl (06). Mashhūr : 03, 04. Rājiḥ : 06.

## Anomalies (12 nouvelles)
- 2254 (01) : Mawāhib 569/1173 « لِاسْتِيفَاءِ » ; lire « إلَّا بِاسْتِيفَاءِ ». Résolue par le contexte. Le sens s'inverse.
- 2255 (01) : Mawāhib 569/1173 « سَعْيِهِ » ; lire « سُبْعِهِ » (569/1174). Résolue. Le sens change.
- 2256 (02) : Mawāhib 569/1176 « لِلْعَبْدِ » ; lire « لِلْعَهْدِ » (91/668). Résolue. Le sens change.
- 2257 (04) : al-Dardīr 21604/581 « مِنْ الْأَسْوَدِ الْيَمَانِي » ; « إلَى » manque (569/1179). Résolue.
- 2258 (05) : Mawāhib 569/1179 « شَاذٍّ رُوَاتِهِ » ; lire « شَاذَرْوَانِهِ » (569/1181). Résolue. Le sens change.
- 2259 (05) : al-Mawwāq 21611/1164 « ابْنُ رُشْدٍ » ; lire « ابْنُ شَاسٍ » (569/1181). Résolue. Nom.
- 2260 (05) : al-ʿAdawī 91/668 et ʿUlaysh 21614/766 « ابْنُ رُشْدٍ » ; lire « ابْنُ رُشَيْدٍ » (569/1179). Résolue. Nom.
- 2261 (06) : ʿUlaysh 21614/766 « كُلِّ الْيَدَيْنِ » ; lire « كُلِّ الْبَدَنِ ». Résolue. Le sens change.
- 2262 (06) : al-Mawwāq 21611/1164–1165 « الْحَجَرِ » ; lire « الْحِجْرِ ». Résolue. Le sens change.
- 2263 (06) : al-Dasūqī 21604/582 « عَنْ الْحَجِّ » ; lire « عَنْ الْحِجْرِ ». Résolue par le contexte. Le sens change.
- 2264 (07) : al-Dardīr 21604/581 « وَإِنْ » en trop (91/669). Résolue. Le sens change.
- 2265 (07) : al-Mawwāq 21611/1166 « مَنْكِبِهِ » ; lire « نُكْتَةٍ » (569/1184). Résolue. Le sens change.

Citées aussi : 2140, 2141, 2142. Dernier n° 2265 (n° 1717 annulé), soit 2 264 anomalies ; prochain n° = 2266. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p6.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 206 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 457 | B 2 457 | C 2 456 | D 2 456. Unité 374 : 21 questions ; aucune répétition de place dans le fichier ; dernière réponse : B.
- Contrôle du site : 2 427 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 06 regardée à l'écran (haut de page).

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 375 = haj-01-06, à partir de la fiche 08 (les tours se font dans la mosquée, et à la suite). Sources : Mawāhib t. 3, à partir de la p. 75 (569/1184) ; al-Dardīr t. 2, p. 31–32 (21604/581–582) ; al-Kharashī à partir de 91/669 ; al-Mawwāq à partir de 21611/1166 ; ʿUlaysh à partir de 21614/767 ; at-Tawḍīḥ à partir de 14442/1069.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 374)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -05 ✓ (148 fiches) | haj-01-06 : 01 à 07 ✓ (7/31)
Données : plan-p5.js v1.5 | manifeste.js v1.118 | glossaire-p4.js v1.19 | haj-01-p5.js v1.4 | haj-01-p6.js v1.2
Quiz : A 2 457 | B 2 457 | C 2 456 | D 2 456 ; dernière réponse : B
Anomalies : dernier n° 2265 (n° 1717 annulé) ; prochain n° = 2266 ; alertes en attente : 8
Prochaine unité : 375 = haj-01-06, à partir de la fiche 08
Textes attendus : aucun (lecture sur Shamela)
```
