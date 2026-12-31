# Rapport de vérification — unité 365 (2026-12-31) : haj-01-04-07 à -12

**Unité :** 7 fiches : commencer à La Mecque, dans la mosquée, au lieu d'entrée si l'on a le temps, ou hors du territoire sacré pour une ʿoumra ; celui qui n'en est pas sorti.
**Source :** Mawāhib al-Jalīl, t. 3, p. 26–30 (Shamela 569, pages 1135–1139), lu en entier.
**Croisement :** al-Dardīr / al-Dasūqī, t. 2, p. 22–23 (Shamela 21604, pages 572–573), lu en entier.
**Témoins :** al-Kharashī et al-ʿAdawī (91/655–656) ; al-Mawwāq (21611/1126–1130) ; ʿUlaysh (21614/747–749) ; at-Tawḍīḥ (14442/1019–1021).

**Fichiers :**
- `data/lecons/haj/haj-01-p4.js` v1.1 (14 fiches) ;
- `data/glossaire-p4.js` v1.11 : 4 termes (الْحَرَمُ, الْحِلُّ, الْجِعْرَانَةُ, التَّنْعِيمُ), 2 184 au total ;
- plan, manifeste et code inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite365\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Vérification
| Fiche | Statut | Avis retenu | Fondement |
|---|---|---|---|
| 07 | mandub | La Mecque : le mieux, pas une obligation | « أَيْ الْأَوْلَى … لَا الْمُتَعَيَّنُ » (21604/572) |
| 08 | mandub | à l'intérieur de la mosquée, assis où l'on a prié | « أَيْ فِي جَوْفِهِ » (572) |
| 09 | mandub | retourner au lieu d'entrée, si l'on a le temps | « فَيُنْدَبُ لَهُ الْخُرُوجُ » (572) |
| 10 | wajib | sortir du territoire sacré ; sinon l'intention compte, sans bête | « وَلَا يَجُوزُ الْإِحْرَامُ مِنْ الْحَرَمِ » (572) |
| 10b | mandub | **non départagé** : al-Jiʿrâna d'abord (Khalīl, al-Dardīr) ou égalité (la plupart, selon al-Dasūqī) | 572 ; al-ʿAdawī (91/655) |
| 11 | wajib | sortir, revenir, refaire tours et trajets | « لِفَسَادِهِمَا قَبْلَ الْخُرُوجِ » (573) |
| 12 | wajib | une compensation au choix, et non une bête (mot de Khalīl corrigé) | « تَجَوُّزٌ عَنْ افْتَدَى » (573) |

- **Citations** : chaque fragment arabe cité d'un texte a été retrouvé par outil dans la page indiquée. Les seuls fragments absents sont les lectures proposées pour corriger une anomalie, présentées comme telles.
- **Tarjīḥ d'al-Ḥaṭṭāb** : 07, 08, 09, 10b, 11, 12 ; aucun pour 10.
- **Corrections à la relecture** : 12, « Abū Muḥammad » laissé tel que le texte le nomme ; phrase annonçant une suite non lue retirée ; 10, exemple d'une ʿoumra faite pour une personne vivante remplacé (autre question).
- **Non traité par ces textes, et dit dans la fiche 09** : visas et contrôles entre les villes.

## Anomalies (6 nouvelles)
- 2168 (07) : Mawāhib 569/1135 « بَعْدَ إحْرَامِهِ مِنْ الْحَرَمِ » ; lire « مِنْ الْحِلِّ » (at-Tawḍīḥ, 14442/1020). Résolue. Le sens s'inverse.
- 2169 (07) : Mawāhib 569/1135 « وَإِنَّمَا وَجَبَ عَلَيْهِ الدَّمُ » ; négation manquante. Résolue par le contexte. Le sens s'inverse.
- 2170 (08) : Mawāhib 569/1136 « أَوْ بِخُرُوجِهِ » ; lire « وَبِخُرُوجِهِ » (même page). Résolue. Le sens change.
- 2171 (09) : al-Mawwāq 21611/1128 « وَاجِبٌ لِآفَاقِيٍّ » ; lire « وَأَحَبُّ » (at-Tawḍīḥ, 14442/1020). Résolue. Le sens change.
- 2172 (11) : Mawāhib 569/1139 « أَحْرَمَ بِالْعُمْرَةِ مِنْ الْحِلِّ » ; lire « مِنْ الْحَرَمِ ». Résolue par le contexte. Le sens s'inverse.
- 2173 (12) : Mawāhib 569/1139 « لَفْظَ إنَّمَا هُوَ » ; mot manquant « الدَّمِ ». Résolue par le contexte.

Citées aussi : 2119 à 2121. Dernier n° 2173 (n° 1717 annulé), soit 2 172 anomalies ; prochain n° = 2174. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p4.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; glossaire : aucun doublon.
- `quizstat.js` (tout le cours) : A 2 406 | B 2 406 | C 2 407 | D 2 407. Unité 365 : 21 questions, aucune position répétée deux fois de suite ; dernière réponse : D.
- Contrôle du site : 2 367 fiches chargées, erreurs 0, anomalies 0 ; rendu des 14 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 366 = fiches haj-01-04-13 à -19 (les cinq lieux d'entrée, la mer, l'Égyptien, les règles), 7 fiches. Sources : Mawāhib t. 3, p. 30–40 (569/1139–1149) ; al-Dardīr / al-Dasūqī t. 2, p. 23–24 (21604/573–574) ; al-Kharashī à partir de 91/656 ; al-Mawwāq à partir de 21611/1130 ; ʿUlaysh à partir de 21614/749.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 365)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -03 ✓ (81 fiches) | haj-01-04 : 14 fiches sur 33 | haj-01-05 et -06 : plan ✓
Données : plan-p5.js v1.4 | manifeste.js v1.116 | glossaire-p4.js v1.11 | haj-01-p4.js v1.1
Quiz : A 2 406 | B 2 406 | C 2 407 | D 2 407 ; dernière réponse : D
Anomalies : dernier n° 2173 (n° 1717 annulé) ; prochain n° = 2174 ; alertes en attente : 8
Prochaine unité : 366 = haj-01-04-13 à -19
Textes attendus : aucun (lecture sur Shamela)
```
