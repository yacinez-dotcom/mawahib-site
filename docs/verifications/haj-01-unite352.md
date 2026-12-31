# Rapport de vérification — unité 352 (2026-12-31) : être capable de partir

**Unité :** fiches haj-01-02-01, -02, -03, -04, -04b, -05, -06 (7 fiches). Début de la partie haj-01-02.
**Source :** Mawāhib al-Jalīl, t. 2, p. 491–502 (Shamela 569, pages 1041–1052).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 5–7 (Shamela 21604, pages 555–557).
**Témoins :** al-Kharashī et al-ʿAdawī (91/638–639) ; al-Mawwāq (21611/1079–1085) ; ʿUlaysh (21614/714–717).

**Fichiers :**
- `data/lecons/haj/haj-01-p1.js` v1.2 (≈ 123 Ko) ;
- `data/glossaire-p4.js` v1.2 (1 terme : اِسْتِطَاعَة) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite352\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 49 fragments arabes relevés par l'outil ; les citations ont été cherchées dans les pages lues. Une citation (06, Ibn Shās) est à cheval sur 21611/1084–1085. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 03, une citation d'al-Ḥaṭṭāb commençait par un mot de trop (« وَهُوَ » pour « هُوَ ») ; 05, un bout de phrase sans appui dans le texte a été retiré.
3. **Statuts** : mashhūr : 02, 04. Rājiḥ : 03 (« الْأَظْهَرِ »). Muʿtamad confirmé pour les sept (05 : règle ancienne).
4. **Tarjīḥ d'al-Ḥaṭṭāb** : 01, 02, 03, 04, 05.
5. **Divergences** : 02, 03, 04, 04b, 05, 06.
6. **Statuts juridiques** : `wajib` 7.
7. **Droit ancien signalé** : 05 (vente d'un esclave). **Choix de rédaction signalé** : 05.
8. **Silences signalés** : 02 (visas, quotas, santé), 03 (frais officiels), 04 (frontières, travail à l'étranger), 04b (fauteuils roulants), 06 (seul logement, voiture nécessaire au travail).
9. **Non repris** : l'enrôlement d'un remplaçant pour le chef d'État (traité plus loin), les mérites des transports anciens, le prix du chien.

## Anomalies (7 nouvelles)
- 2011 (01) : Mawāhib 569/1041 « مِنْهُمْ ابْنُ الْحَاجِبِ » ; lire « ابْنُ الْحَاجِّ » (569/1025). Résolue.
- 2012 (02) : Mawāhib 569/1043 « مِنْ عُذْرٍ » ; lire « مِنْ عَدُوٍّ ». Résolue par le contexte.
- 2013 (02) : Mawāhib 569/1044 « بَيْنَ الْمُدَوَّنَةِ وَغَيْرِهَا » ; lire « الْمَدِينَةِ ». Résolue par le contexte.
- 2014 (02) : al-Dasūqī 21604/556 « لَا يُمْكِنُ دَفْعُهُ » ; le sens demande l'affirmation (ʿUlaysh 21614/714, al-Ḥaṭṭāb 569/1044). Résolue.
- 2015 (03) : Mawāhib 569/1043 « مَالًا يُجْحِفُ » ; lire « مَا لَا يُجْحِفُ ». Résolue. Le sens s'inverse.
- 2016 (04) : al-Kharashī 91/639 « الْقَاضِي عِيَاضٌ … اعْتِبَارَهُ » ; il s'agit de ʿAbd al-Wahhāb, et de « اعْتِيَادَهُ » (al-Dasūqī 21604/556). Résolue.
- 2017 (04) : ʿUlaysh 21614/716 « لَمْ يُعِدْ » ; lire « لَمْ يَعْتَدْ ». Résolue par le contexte.

Citée aussi : 1968 (04). Dernier n° 2017 (n° 1717 annulé), soit 2 016 anomalies ; prochain n° = 2018. Non résolus : 59, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p1.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 165 termes.
- `quizstat.js` (tout le cours) : A 2 349 | B 2 346 | C 2 344 | D 2 342. Unité 352 : 21 questions ; dernière réponse : B. Les 21 réponses désignées ont été relues.
- Contrôle du site : 2 293 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 02 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 353 = haj-01-02-07 à -11. Sources : Mawāhib t. 2, à partir de la p. 502 (569/1052) ; al-Dardīr / al-Dasūqī t. 2, p. 7 et suivantes (21604/557) ; al-Kharashī à partir de 91/639 ; al-Mawwāq à partir de 21611/1085 ; ʿUlaysh à partir de 21614/717.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 352)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 : 7 fiches sur 20 | haj-01-03 : plan ✓
Données : plan-p5.js v1.0 | manifeste.js v1.113 | glossaire-p4.js v1.2 | haj-01-p1.js v1.2
Quiz : A 2 349 | B 2 346 | C 2 344 | D 2 342 ; dernière réponse : B
Anomalies : dernier n° 2017 (n° 1717 annulé) ; prochain n° = 2018 ; alertes en attente : 8
Prochaine unité : 353 = haj-01-02-07 à -11
Textes attendus : aucun (lecture sur Shamela)
```
