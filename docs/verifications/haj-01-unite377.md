# Rapport de vérification — unité 377 (2026-12-31) : les sept trajets, et les tours qui n'étaient pas valables

**Unité :** fiches haj-01-06-23 à -28, avec -24b (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 84–89 (Shamela 569, pages 1193–1198).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 34–36 (Shamela 21604, pages 584–586).
**Témoins :** al-Kharashī et al-ʿAdawī (91/671–673) ; al-Mawwāq (21611/1175–1181) ; ʿUlaysh (21614/772–774) ; at-Tawḍīḥ (14442/1061–1062, 1064–1065, 1086–1087, 1090–1091).

**Fichiers :**
- `data/lecons/haj/haj-01-p7.js` v1.1 ;
- inchangés : le code, le plan, le manifeste, le glossaire (aucun nouveau terme).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite377\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : les citations arabes des quiz et des avis retenus ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **23** : pilier, d'après l'école (al-Ḥaṭṭāb : « الْمَعْرُوفُ ») ; l'autre récit de Mālik (une bête suffit) est donné. S'arrêter pour la prière pendant les trajets : ʿUlaysh et al-ʿAdawī disent non, parce que le lieu était hors de la mosquée ; mis en alerte, sans règle pour aujourd'hui.
3. **24 et 24b** : des tours, quels qu'ils soient, suffisent pour que les trajets soient valables ; des tours obligatoires sont nécessaires pour ne rien devoir. Avoir l'intention : « sunna » pour al-Kharashī, « obligation » pour al-ʿAdawī ; la fiche donne les deux.
4. **25** : ne pas revenir si l'on a fait depuis d'autres tours suivis de trajets : al-Kharashī et al-Dasūqī, avec une bête si l'on est loin. Al-Ḥaṭṭāb penche aussi pour « cela suffit ».
5. **27** : trajets refaits après le grand tour sans connaître l'erreur : une bête légère (Ibn Yoūnous) ; en la connaissant : rien.
6. **28** : la facilité vaut-elle pour celui qui savait ? Al-Kharashī et al-Dasūqī attribuent à al-Ḥaṭṭāb un « oui » ; notre édition de Mawāhib (569/1197) dit « الظَّاهِرُ حَمْلُهُ عَلَى النِّسْيَانِ ». Écart signalé dans la fiche. Al-Jazūlī : aucun désaccord, cela ne suffit pas.
7. **Statuts juridiques** : `fard` 1 (23), `wajib` 6. Muʿtamad confirmé pour les sept. Mashhūr : 24, 24b, 28.

## Anomalies (12 nouvelles)
- 2290 (23) : Mawāhib 569/1193 « بِالرُّجُوعِ » ; lire « بِعَدَمِ الرُّجُوعِ ». Résolue par le contexte. Le sens s'inverse.
- 2291 (23) : Mawāhib 569/1195–1196, passage étranger inséré au milieu d'une phrase ; répétition de 569/1148. Résolue.
- 2292 (23) : Mawāhib 569/1195 « طُهْرَانَيْ » ; lire « ظَهْرَانَيْ ». Résolue par le contexte. Le sens change.
- 2293 (24) : Mawāhib 569/1194 « وَيَكْفِي » ; lire « أَوْ يَكْفِي » (14442/1087). Résolue. Le sens change.
- 2294 (24b) : ʿUlaysh 21614/773 « وَالْإِقْدَامُ » ; lire « وَإِلَّا فَدَمٌ » (21604/585). Résolue. Le sens change.
- 2295 (25) : ʿUlaysh 21614/773 « الْمُحِيطِ » ; lire « الْمَخِيطِ » (569/1196). Résolue. Le sens change.
- 2296 (25) : al-Kharashī 91/673 « وَيَفْتَدِي » ; lire « وَيُهْدِي » (21604/585). Résolue. Le sens change.
- 2297 (25) : al-Kharashī 91/673 « إنْ لَمْ يُصَادِفْ » ; lire « إذْ » (21604/585). Résolue. Le sens change.
- 2298 (26) : al-ʿAdawī 91/673 « مِنْ عَرَفَةَ » ; lire « مِنْ عُمْرَةٍ » (21604/585). Résolue. Le sens change.
- 2299 (27) : ʿUlaysh 21614/774 « يُعِدْ طَوَافَ » ; lire « بَعْدَ طَوَافِ » (569/1198). Résolue. Le sens change.
- 2300 (28) : al-Mawwāq 21611/1180, « بَلَدِهِ إلَّا » manque (569/1197). Résolue. Le sens s'inverse.
- 2301 (28) : Mawāhib 569/1197 « وَقَالَ ابْنُ عَبْدِ الْحَكَمِ » ; lire « وَقَالَهُ » (14442/1061). Résolue.

Citées aussi : 2149, 2150, 2151, 2152. Dernier n° 2301 (n° 1717 annulé), soit 2 300 anomalies ; prochain n° = 2302. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p7.js : OK. `verif.js` (haj) : erreurs 0 ; 2 207 termes.
- `quizstat.js` (tout le cours) : A 2 473 | B 2 473 | C 2 473 | D 2 473. Unité 377 : 21 questions ; aucune répétition de place ; dernière réponse : B.
- Contrôle du site : 2 449 fiches chargées, erreurs 0, anomalies 0 ; rendu des 29 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 24b regardée à l'écran (haut de page), sa règle pratique a été rendue plus claire ensuite.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 378 = haj-01-06-29 et -29b, la synthèse de haj-01-06 et l'audit de la partie. Sources : Mawāhib t. 3, à partir de la p. 89 (569/1198) ; al-Dardīr t. 2, p. 36 (21604/586) ; al-Kharashī à partir de 91/673 ; al-Mawwāq 21611/1180–1182 ; ʿUlaysh 21614/775 ; at-Tawḍīḥ 14442/1062–1064.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 377)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -05 ✓ (148 fiches) | haj-01-06 : 01 à 28 ✓ (29/31)
Données : plan-p5.js v1.5 | manifeste.js v1.119 | glossaire-p4.js v1.20 | haj-01-p6.js v1.3 | haj-01-p7.js v1.1
Quiz : A 2 473 | B 2 473 | C 2 473 | D 2 473 ; dernière réponse : B
Anomalies : dernier n° 2301 (n° 1717 annulé) ; prochain n° = 2302 ; alertes en attente : 8
Prochaine unité : 378 = haj-01-06-29, -29b, synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
