# Rapport de vérification — unité 366 (2026-12-31) : haj-01-04-13 à -19

**Unité :** 7 fiches : les cinq lieux d'entrée, celui qui habite plus près, passer à la hauteur d'un lieu, la mer, l'Égyptien à Dhou l-Ḥoulayfa, les règles, le début du lieu.
**Source :** Mawāhib al-Jalīl, t. 3, p. 30–40 (Shamela 569, pages 1139–1149), lu en entier.
**Croisement :** al-Dardīr / al-Dasūqī, t. 2, p. 23–24 (Shamela 21604, pages 573–574), lu en entier.
**Témoins :** al-Kharashī et al-ʿAdawī (91/656–657) ; al-Mawwāq (21611/1130–1134) ; ʿUlaysh (21614/749–752) ; at-Tawḍīḥ (14442/1021–1025).

**Fichiers :**
- `data/lecons/haj/haj-01-p4.js` v1.2 (21 fiches, ≈ 134 Ko) ;
- `data/glossaire-p4.js` v1.12 : 5 termes (ذُو الْحُلَيْفَةِ, يَلَمْلَمُ, قَرْنُ الْمَنَازِلِ, ذَاتُ عِرْقٍ, مُحَاذَاةُ الْمِيقَاتِ), 2 189 au total ;
- plan, manifeste et code inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite366\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Vérification
| Fiche | Statut | Avis retenu | Fondement |
|---|---|---|---|
| 13 | wajib | les cinq lieux, pour le pèlerinage et la ʿoumra | « فَالْمِيقَاتُ الْمَكَانِيُّ لِلْحَجِّ وَالْعُمْرَةِ » (21604/573) |
| 14 | wajib | sa maison ou sa mosquée | « فَيُحْرِمُ مِنْ مَسْكَنِهِ أَوْ مَسْجِدِهِ » (573) |
| 15 | wajib | à la hauteur d'un lieu, ou là où l'on passe | « أَوْ مَرَّ بِهِ مِنْهَا … » (573) |
| 16 | wajib | seulement la mer qui longe la côte (phrase de Khalīl limitée) | « لَكِنَّ الْمُعْتَمَدَ تَقْيِيدُهُ بِبَحْرِ الْقُلْزُمِ » (573) |
| 17 | mandub | Dhou l-Ḥoulayfa : mieux, pas obligatoire | « أَوْلَى فَقَطْ لَا وَاجِبٌ » (574) |
| 18 | mandub | ne pas attendre la fin des règles | « فَالْأَوْلَى لَهَا الْإِحْرَامُ مِنْ الْحُلَيْفَةِ » (574) |
| 19 | mandub | le début du lieu ; la mosquée à Dhou l-Ḥoulayfa | « لِمَا فِيهِ مِنْ الْمُبَادَرَةِ لِلطَّاعَةِ » (574) |

- **Citations** : chaque fragment arabe cité d'un texte a été retrouvé par outil dans la page indiquée. Les seuls fragments absents sont les lectures proposées pour corriger une anomalie, présentées comme telles.
- **Tarjīḥ d'al-Ḥaṭṭāb** : 13, 14, 16, 17, 18, 19 ; aucun pour 15.
- **Avion** : absent de ces textes. Les fiches 15 et 16 le disent et n'en déduisent rien ; la 16 renvoie à un savant.
- **France** : non nommée dans ces textes ; dit dans la fiche 13.

## Anomalies (7 nouvelles)
- 2174 (13) : Mawāhib 569/1142 « لِحَدِيثِ أَبِي رَوَاهُ » ; mot manquant, sans doute « دَاوُد » (at-Tawḍīḥ, 14442/1023). Résolue.
- 2175 (13) : ʿUlaysh 21614/749, al-Jouḥfa à huit étapes de La Mecque ; Mawāhib 569/1140 et al-Kharashī 91/656 : cinq de La Mecque, huit de Médine. Résolue. Le sens change.
- 2176 (14) : Mawāhib 569/1145 « وَلَوْ مَرَّ مِنْ مَنْزِلِهِ » ; lire « مَنْ مَنْزِلُهُ ». Résolue par le contexte. Le sens change.
- 2177 (16) : Mawāhib 569/1144, verbe manquant avant « إذَا حَاذَى الْجُحْفَةَ » (al-Mawwāq, 21611/1131). Résolue.
- 2178 (16) : Mawāhib 569/1144 « لِلصَّرُورَةِ » ; lire « لِلضَّرُورَةِ » (ʿUlaysh, 21614/751). Résolue. Le sens change.
- 2179 (16) : ʿUlaysh 21614/751 « الرِّبْحُ » ; lire « الرِّيحُ ». Résolue. Le sens change.
- 2180 (16) : ʿUlaysh 21614/751 « قَبْلَ تَقْيِيدِ سَنَدٍ » ; lire « قَبِلَ تَقْيِيدَ سَنَدٍ » (569/1144). Résolue. Le sens change.

Citée aussi : 2122. Dernier n° 2180 (n° 1717 annulé), soit 2 179 anomalies ; prochain n° = 2181. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p4.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; glossaire : aucun doublon.
- `quizstat.js` (tout le cours) : A 2 412 | B 2 412 | C 2 412 | D 2 411. Unité 366 : 21 questions, aucune position répétée deux fois de suite ; dernière réponse : C.
- Contrôle du site : 2 374 fiches chargées, erreurs 0, anomalies 0 ; rendu des 21 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 16 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 367 = fiches haj-01-04-20 à -25b (se préparer, ne pas dire l'intention, qui n'a rien à faire, qui doit entrer), 7 fiches. Sources : Mawāhib t. 3, p. 40–42 (569/1149–1151) ; al-Dardīr / al-Dasūqī t. 2, p. 24–25 (21604/574–575) ; al-Kharashī à partir de 91/657 ; al-Mawwāq à partir de 21611/1134 ; ʿUlaysh à partir de 21614/752.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 366)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -03 ✓ (81 fiches) | haj-01-04 : 21 fiches sur 33 | haj-01-05 et -06 : plan ✓
Données : plan-p5.js v1.4 | manifeste.js v1.116 | glossaire-p4.js v1.12 | haj-01-p4.js v1.2
Quiz : A 2 412 | B 2 412 | C 2 412 | D 2 411 ; dernière réponse : C
Anomalies : dernier n° 2180 (n° 1717 annulé) ; prochain n° = 2181 ; alertes en attente : 8
Prochaine unité : 367 = haj-01-04-20 à -25b
Textes attendus : aucun (lecture sur Shamela)
```
