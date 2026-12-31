# Vérification — unité 391 : fin de la nuit à Mouzdalifa, Monument sacré, Mouḥassir, et synthèse de haj-01-11

**Source :** Mawāhib al-Jalīl, t. 3, p. 125 (Shamela 569, page 1234).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44–45 (Shamela 21604, pages 594–595).
**Témoins :** al-Kharashī et al-ʿAdawī (91/687) ; al-Mawwāq (21611/1214–1216) ; ʿUlaysh (21614/799–800) ; at-Tawḍīḥ (14442/1103–1106).

**Fichiers :** `data/lecons/haj/haj-01-p10.js` v1.1 (≈ 69 Ko) ; `data/glossaire-p4.js` v1.29 (1 terme : غَلَسٌ). Inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite391\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été retrouvées par outil dans les pages lues ; « وَنُدِبَ إسْرَاعٌ » (12), coupée par une parenthèse chez al-Dardīr, a été vue à l'œil. Les phrases en français ont été relues, sans outil.
2. **05** : la condition de Khalīl (« s'il est parti avec l'imam ») est corrigée par quatre auteurs (« s'il s'est tenu avec l'imam ») : divergence citée. Alerte : les textes ne parlent pas des embouteillages.
3. **06** : `wajib` traduit « chaque prière à son heure » ; les avis plus souples (Ibn al-Qāsim, un récit de Mālik) sont cités.
4. **07** : `mandub` suit le premier sens d'al-Dardīr ; l'obligation de refaire le ʿishāʾ prié trop tôt figure dans la règle et dans l'effet.
5. **09** : sunna, contre la lettre de Khalīl (al-Dasūqī, al-ʿAdawī). L'absence de bête vient d'al-Moudawwana (at-Tawḍīḥ, 14442/1104).
6. **11** : `makruh` : al-Dardīr et Sanad.
7. **12** : l'histoire de l'éléphant est présentée comme contestée (al-ʿAdawī).
8. **05, 08, 10** : sans « ص » : l'alerte le dit.
9. **Statuts juridiques** : `mandub` 4, `sunna` 2, `wajib` 1, `makruh` 1. Muʿtamad confirmé pour les huit.

## Anomalies (3 nouvelles)
- 2416 (08) : al-Kharashī 91/687 « قَبْلَ الْوُضُوءِ » ; lire « الضَّوْءِ » (21604/595). Résolue. Le sens change.
- 2417 (09) : Mawāhib 569/1234 « يَرْكَعُونَ » ; lire « يَدْفَعُونَ » (14442/1106). Résolue. Le sens change.
- 2418 (09) : ʿUlaysh 21614/800 « الْعَشَائِرِ » ; lire « الشَّعَائِرِ » (21604/595, 91/687). Résolue. Le sens change.

Citées aussi : 2380, 2381, 2382. Dernier n° 2418 (n° 1717 annulé), soit 2 417 anomalies ; prochain n° = 2419. Non résolues : 67, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 226 termes.
- `quizstat.js` (tout le cours) : A 2 548 | B 2 548 | C 2 548 | D 2 548. Unité 391 : 32 questions, 8 par position ; dernière réponse : A.
- Contrôle du site : 2 532 fiches chargées, erreurs 0, anomalies 0 ; rendu des 9 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches et 1 synthèse `verifie`. Partie haj-01-11 complète (12 fiches).

## Suite
Prochaine unité : 392 = haj-01-12-01 à -08 (les cailloux de la grande stèle, le matin de la fête). Sources : Mawāhib 569/1234–1236 ; al-Dardīr / al-Dasūqī 21604/595–596 ; al-Kharashī 91/687–688 ; al-Mawwāq 21611/1216–1218 ; ʿUlaysh 21614/800–801. À contrôler : al-Mawwāq 21611/1217 « فَأَمَّا فِي يَوْمِ النَّحْرِ فَيَرْمِي مَاشِيًا » (12-02).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 391)
```
Livre du pèlerinage : [███████████████░░░░░] 73 % (219 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -11 ✓ (260 fiches) | haj-01-12 à -14 : plan ✓ (0 fiche sur 69)
Données : plan-p5.js v1.7 | manifeste.js v1.122 | glossaire-p4.js v1.29 | haj-01-p9.js v1.4 | haj-01-p10.js v1.1
Quiz : A 2 548 | B 2 548 | C 2 548 | D 2 548 ; dernière réponse : A
Anomalies : dernier n° 2418 (n° 1717 annulé) ; prochain n° = 2419 ; alertes en attente : 8
Prochaine unité : 392 = haj-01-12-01 à -08
Textes attendus : aucun (lecture sur Shamela)
```
