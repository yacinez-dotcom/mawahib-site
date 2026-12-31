# Rapport de vérification — unité 353 (2026-12-31) : jusqu'où aller pour partir

**Unité :** fiches haj-01-02-07 à -11 (5 fiches, environ 16 pages de source).
**Source :** Mawāhib al-Jalīl, t. 2, p. 502–518 (Shamela 569, pages 1052–1068).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 7–8 (Shamela 21604, pages 557–558).
**Témoins :** al-Kharashī et al-ʿAdawī (91/639–640) ; al-Mawwāq (21611/1085–1090) ; ʿUlaysh (21614/717–719).

**Fichiers :**
- `data/lecons/haj/haj-01-p1.js` v1.3 (≈ 156 Ko) ; il approche de la limite de 200 Ko ;
- `data/glossaire-p4.js` v1.3 (1 terme : سُؤَالُ النَّاسِ) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite353\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 5 fiches
1. **Traçabilité** : 40 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Correction d'une fiche précédente** : 06, l'alerte disait que ces pages ne parlent pas du logement d'une famille. La suite du texte en parle (t. 2, p. 504) : l'alerte renvoie désormais à la fiche 07.
3. **Statuts** : mashhūr : 07, 10 (deux avis dits répandus, par Zarrūq et par al-Juzūlī), 11. Rājiḥ : 09. Shādh : 11 (Ibn Shaʿbān, d'après Ibn Rushd). Muʿtamad confirmé pour les cinq.
4. **Tarjīḥ d'al-Ḥaṭṭāb** : 07, 08, 09, 11.
5. **Divergences** : les cinq fiches. Dans 09 et 11, al-Dardīr corrige ou précise Khalīl.
6. **Statuts juridiques** : `wajib` 3, `mubah` 1 (08 : pas d'obligation d'emprunter ni d'accepter), `makruh` 1 (09).
7. **Silences signalés** : 08 (crédits à la consommation), 09 (cagnottes), 10 (séjour limité), 11 (avion).
8. **Non repris, et signalé** : 11 (bateaux de pays en guerre). 07 : la question de l'épouse est rapportée dans les alertes, sans en faire un conseil.
9. **Non repris** : 07 (serments, esclaves, salarié engagé pour un an).

## Anomalies (10 nouvelles)
- 2018 (07) : Mawāhib 569/1053 « بِمَهْلٍ » ; lire « يُمْهَلُ ». Résolue par le contexte.
- 2019 (07) : Mawāhib 569/1053 « لِأَبِي الْقَاسِمِ » ; lire « لِابْنِ الْقَاسِمِ » (même page). Résolue.
- 2020 (08) : Mawāhib 569/1056 « فَرْضًا » ; lire « قَرْضًا ». Résolue par le contexte.
- 2021 (08) : Mawāhib 569/1057 « الشَّارِبُ » ; lire « الشَّابُّ ». Résolue par le contexte.
- 2022 (08) : al-Kharashī 91/640 « جَزَّأَهُ » ; lire « جَزَاهُ » (Mawāhib 569/1056). Résolue.
- 2023 (09) : al-Mawwāq 21611/1087, deux phrases d'Ibn ʿArafa mêlées ; texte complet en 569/1060. Résolue.
- 2024 (09) : Mawāhib 569/1060 « كَرَاهَتِهِ وَإِبَاحَتِهِ » ; ordre à inverser (21604/558, 21614/718, 569/1059). Résolue.
- 2025 (10) : al-Mawwāq 21611/1088, « إنْ » manque. Résolue.
- 2026 (11) : Mawāhib 569/1061 « سَوَاءٌ » ; lire « سِوَاهُ ». Résolue par le contexte.
- 2027 (11) : Mawāhib 569/1064 « فِي النَّقْلِ » ; lire « فِي النَّفْلِ ». Résolue par le contexte.

Citées aussi : 1969 (07), 1970 (11). Dernier n° 2027 (n° 1717 annulé), soit 2 026 anomalies ; prochain n° = 2028. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p1.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 166 termes.
- `quizstat.js` (tout le cours) : A 2 354 | B 2 350 | C 2 348 | D 2 346. Unité 353 : 17 questions ; dernière réponse : B. Les 17 réponses désignées ont été relues.
- Contrôle du site : 2 298 fiches chargées, erreurs 0, anomalies 0 ; rendu des 12 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 07 regardée à l'écran.

## Verdict
5 fiches `verifie`.

## Suite
Prochaine unité : 354 = haj-01-02-12 à -14 (le voyage de la femme). Sources : Mawāhib t. 2, p. 518–528 (569/1068–1078) ; al-Dardīr / al-Dasūqī t. 2, p. 8 et suivantes (21604/558) ; al-Kharashī à partir de 91/640 ; al-Mawwāq à partir de 21611/1090 ; ʿUlaysh à partir de 21614/719. À citer : 1971, 1972 ; relevé en passant : 569/1068 « فِي الْبَرِّ لِخَوْفِ الِانْكِشَافَ » (lire « فِي الْبَحْرِ »), à numéroter alors.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 353)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 : 12 fiches sur 20 | haj-01-03 : plan ✓
Données : plan-p5.js v1.0 | manifeste.js v1.113 | glossaire-p4.js v1.3 | haj-01-p1.js v1.3
Quiz : A 2 354 | B 2 350 | C 2 348 | D 2 346 ; dernière réponse : B
Anomalies : dernier n° 2027 (n° 1717 annulé) ; prochain n° = 2028 ; alertes en attente : 8
Prochaine unité : 354 = haj-01-02-12 à -14
Textes attendus : aucun (lecture sur Shamela)
```
