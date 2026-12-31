# Rapport de vérification — unité 357 (2026-12-31) : l'année du contrat, la récompense à la fin, les frais payés

**Unité :** fiches haj-01-03-08 à -14b (9 fiches, 7 masāʾil).
**Source :** Mawāhib al-Jalīl, t. 2, p. 552–555 (Shamela 569, pages 1102–1105).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 12–14 (Shamela 21604, pages 562–564).
**Témoins :** al-Kharashī et al-ʿAdawī (91/644–646) ; al-Mawwāq (21611/1104–1108) ; ʿUlaysh (21614/727–730).

**Fichiers :**
- `data/lecons/haj/haj-01-p2.js` v1.2 (≈ 128 Ko) ;
- `data/glossaire-p4.js` v1.6 (2 termes : جِعَالَة, فِدْيَةُ الْأَذَى) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite357\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 9 fiches
1. **Traçabilité** : 62 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues (celle du quiz 3 de la fiche 08 est à cheval sur 21604/562–563). Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr : 08 (al-Ḥaṭṭāb), 09 (al-Kharashī). Muʿtamad confirmé pour les neuf ; pour 12b, la faute seulement.
3. **Tarjīḥ d'al-Ḥaṭṭāb** : 08, 10, 12b, 13.
4. **Divergences principales** : 10 et 11 (« vaut mieux » selon al-Dardīr ; « est valable aussi » selon al-Ḥaṭṭāb pour 10, al-Bannānī pour 11) ; 12b (argent à rendre selon al-Dardīr ; rien à reprendre à prix fixé selon al-Ḥaṭṭāb).
5. **Statuts juridiques** : `wajib` 5 (09, 12, 13, 14, 14b), `haram` 2 (08, 12b), `mubah` 2 (10, 11).
6. **14b** : phrase absente du « ص » de Mawāhib ; signalé dans la fiche.
7. **Attribution discordante signalée** : 09 (Ibn al-Qaṣṣār selon al-Dasūqī, Ibn al-ʿAṭṭār selon les autres).
8. **Silences signalés** : 12 (avion), 13 (cartes bancaires). 12b ne tranche pas un cas réel.
9. **Non repris** : 08 (pèlerinage invalidé par l'envoyé : sera vu avec 03-26).

## Anomalies (10 nouvelles)
- 2055 (08) : al-Kharashī 91/645 « عَلَى الْمُسْتَأْجَرِ » ; lire « الْمُسْتَأْجِرِ » (569/1102). Résolue. Le sens s'inverse.
- 2056 (09) : al-Kharashī 91/645 « أَنْ يُعَيِّنَ » ; lire « إنْ لَمْ يُعَيِّنْ » (même page). Résolue. Le sens s'inverse.
- 2057 (10) : Mawāhib 569/1103 « عِزَّاوِيٍّ » ; lire « غَزْوٍ » (al-ʿAdawī, 91/645). Résolue.
- 2058 (12) : Mawāhib 569/1104 « إلَى مَا » ; lire « إلَّا مَا » (21611/1106). Résolue.
- 2059 (12) : Mawāhib 569/1103 « لَا يَتَعَيَّنُ » ; lire « لَا يَنْبَغِي » (21611/1106). Résolue. Le sens change.
- 2060 (12) : ʿUlaysh 21614/728 « يُفْهَمُ غَيْرُ » ; lire « بِفَهْمِ غَيْرِ » (21604/563). Résolue.
- 2061 (12b) : al-Dasūqī 21604/563 « عِلِّيّه » ; lire « عَلَيْهِ » (21614/728). Résolue.
- 2062 (13) : Mawāhib 569/1104 « بِغَيْرِ شَرْطٍ » ; peut-être « تَفْرِيطٍ ». **Non résolue** (aucun témoin) ; la fiche ne s'appuie pas dessus.
- 2063 (13) : al-Mawwāq 21611/1106 « مَالًا بَدَلَهُ » ; lire « مَا لَا بُدَّ لَهُ » (569/1104, 21611/1107). Résolue.
- 2064 (14) : al-Dasūqī 21604/564 « حَيْثُ يَثْبُتُ » ; lire « حَتَّى يَثْبُتَ » (569/1104, 21614/730). Résolue. Le sens change.

Citées aussi : 1975 (08), 1976 (09), 1977 (12), 1978 (14). Dernier n° 2064 (n° 1717 annulé), soit 2 063 anomalies ; prochain n° = 2065. Non résolues : 61, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p2.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 171 termes.
- `quizstat.js` (tout le cours) : A 2 376 | B 2 371 | C 2 369 | D 2 365. Unité 357 : 27 questions ; dernière réponse : A.
- Contrôle du site : 2 322 fiches chargées, erreurs 0, anomalies 0 ; rendu des 16 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran.

## Verdict
9 fiches `verifie`.

## Suite
Prochaine unité : 358 = haj-01-03-15 à -20. Sources : Mawāhib t. 2, p. 554–557 (569/1104 et suivantes) ; al-Dardīr / al-Dasūqī t. 2, à partir de la p. 14 (21604/564) ; al-Kharashī à partir de 91/646 ; al-Mawwāq à partir de 21611/1107 ; ʿUlaysh à partir de 21614/730. À citer : 1979 (18), 1980 (19), 1981 (20).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 357)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 : 16 fiches sur 47
Données : plan-p5.js v1.1 | manifeste.js v1.114 | glossaire-p4.js v1.6 | haj-01-p2.js v1.2
Quiz : A 2 376 | B 2 371 | C 2 369 | D 2 365 ; dernière réponse : A
Anomalies : dernier n° 2064 (n° 1717 annulé) ; prochain n° = 2065 ; alertes en attente : 8
Prochaine unité : 358 = haj-01-03-15 à -20
Textes attendus : aucun (lecture sur Shamela)
```
