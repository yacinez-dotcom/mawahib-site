# Rapport de vérification — unité 370 (2026-12-31) : ce qui ne compte pas, la meilleure façon, réunir la ʿoumra et le pèlerinage

**Unité :** fiches haj-01-05-09 à -15, avec 13b (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 3, p. 48–51 (Shamela 569, pages 1157–1160).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 27–28 (Shamela 21604, pages 577–578).
**Témoins :** al-Kharashī et al-ʿAdawī (91/662–664) ; al-Mawwāq (21611/1146–1149) ; ʿUlaysh (21614/758–760) ; at-Tawḍīḥ (14442/1035–1039, 1047).

**Fichiers :**
- `data/lecons/haj/haj-01-p5.js` v1.2 ;
- `data/glossaire-p4.js` v1.16 (1 terme : ʿoumra invalide) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite370\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : toutes les citations retrouvées dans les pages lues. Celle d'al-Kāfī (13b) commence au bas de la page 1148 d'al-Mawwāq et finit en haut de la page 1149. Les autres fragments sont des lectures proposées, présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr pour 10 (al-Kharashī) et 14 (al-Ḥaṭṭāb, at-Tawḍīḥ).
3. **11** : l'hésitation de Khalīl est tranchée par al-Dasūqī et ʿUlaysh : c'est permis.
4. **12** : al-Dasūqī corrige les mots d'al-Dardīr : le pèlerinage seul est le meilleur même sans ʿoumra après. Même avis chez al-Ḥaṭṭāb.
5. **15** : deux situations distinguées par al-Ḥaṭṭāb (ajout fait à La Mecque, ou avant le territoire sacré) ; ʿUlaysh ne les distingue pas. Signalé.
6. **Statuts juridiques** : `makruh` 1 (09), `wajib` 3 (10, 14, 15), `mubah` 3 (11, 13, 13b), `mandub` 1 (12). Muʿtamad confirmé pour les huit.

## Anomalies (9 nouvelles)
- 2216 (09) : Mawāhib 569/1157 « مَكَّةَ بِعَرَفَةَ » ; lire sans doute « أَوْ بِعَرَفَةَ ». Résolue par le contexte. Le sens change.
- 2217 (10) : al-ʿAdawī 91/663 « نَفَى » ; lire « رَفَضَ » (21611/1147). Résolue. Le sens change.
- 2218 (10) : al-Mawwāq 21611/1147 « لَمْ يُحْمَلْ … بَعْدُ » ; lire « لَمْ يَحْصُلْ … يُعَدُّ » (21604/577 ; 21614/759). Résolue. Le sens change.
- 2219 (12) : Mawāhib 569/1158 « وَتَرَكَ السُّنَّةَ » ; lire « فَقَدْ تَرَكَ السُّنَّةَ » (91/663 ; 21604/578). Résolue. Le sens change.
- 2220 (12) : Mawāhib 569/1158 « الْمُتَمَتِّعِ » ; lire « التَّمَتُّعِ ». Résolue par le contexte.
- 2221 (12) : ʿUlaysh 21614/759 « لِأَنَّهُ هَدْيٌ فِيهِ » ; lire « لَا هَدْيَ فِيهِ » (91/663). Résolue. Le sens s'inverse.
- 2222 (12) : al-ʿAdawī 91/663 « قَدَّمَ » ; lire « قَدِمَ » (21604/577). Résolue. Le sens change.
- 2223 (13) : Mawāhib 569/1159 « فَلَا يَبْعُدُ » ; lire « فَلَا يُعَدُّ ». Résolue par le contexte. Le sens s'inverse.
- 2224 (15) : al-Dardīr 21604/578 « وَاجِبٍ بِالْإِرْدَافِ سَقَطَ » ; lire « وَاجِبٍ، وَبِالْإِرْدَافِ سَقَطَ ». Résolue par le contexte. Le sens change.

Citées aussi : 2130 à 2133. Dernier n° 2224 (n° 1717 annulé), soit 2 223 anomalies ; prochain n° = 2225. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p5.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 197 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 435 | B 2 435 | C 2 435 | D 2 436. Unité 370 : 24 questions ; dernière réponse : A. (Rectificatif, unité 373 : une position était répétée, entre les fiches 12 et 13 ; corrigé.)
- Contrôle du site : 2 402 fiches chargées, erreurs 0, anomalies 0 ; rendu des 16 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 371 = fiches haj-01-05-16 à -21b. Sources : Mawāhib t. 3, à partir de la p. 51 (569/1160) ; al-Dardīr t. 2, à partir de la p. 28 (21604/578) ; al-Kharashī à partir de 91/664 ; al-Mawwāq à partir de 21611/1149 ; ʿUlaysh à partir de 21614/760 ; at-Tawḍīḥ (14442/1035 et suivantes).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 370)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -04 ✓ (114 fiches) | haj-01-05 : 16 fiches sur 34 | haj-01-06 : plan ✓
Données : plan-p5.js v1.4 | manifeste.js v1.117 | glossaire-p4.js v1.16 | haj-01-p5.js v1.2
Quiz : A 2 435 | B 2 435 | C 2 435 | D 2 436 ; dernière réponse : A
Anomalies : dernier n° 2224 (n° 1717 annulé) ; prochain n° = 2225 ; alertes en attente : 8
Prochaine unité : 371 = haj-01-05-16 à -21b
Textes attendus : aucun (lecture sur Shamela)
```
