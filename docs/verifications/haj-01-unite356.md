# Rapport de vérification — unité 356 (2026-12-31) : envoyer quelqu'un, le contrat à prix fixé

**Unité :** fiches haj-01-03-01 à -07 (7 fiches). Début de la partie haj-01-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 546–552 (Shamela 569, pages 1096–1102).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 11–12 (Shamela 21604, pages 561–562).
**Témoins :** al-Kharashī et al-ʿAdawī (91/643–644) ; al-Mawwāq (21611/1098–1104) ; ʿUlaysh (21614/724–727).

**Fichiers :**
- `data/lecons/haj/haj-01-p2.js` v1.1 (≈ 77 Ko) ;
- `data/glossaire-p4.js` v1.5 (2 termes : إِجَارَةُ الضَّمَانِ, إِجَارَةُ الْبَلَاغِ) ;
- `data/plan-p5.js` v1.1 : le titre français de haj-01-03-04 a été corrigé. Il parlait du « lieu habituel de départ » ; il s'agit du lieu où l'on entre en état de pèlerinage. Matn et identifiant inchangés ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite356\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 48 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr : 01 (al-Moutaytiyya), 05. Rājiḥ : 04, 06. Muʿtamad confirmé pour les sept.
3. **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 04, 06.
4. **Divergence nette** : 04. Al-Ḥaṭṭāb retient le pays du contrat ; al-Dardīr, al-Dasūqī et ʿUlaysh, le pays du défunt. Les deux avis sont dans la fiche. Autres : les sept fiches.
5. **Statuts juridiques** : `makruh` 1 (01), `wajib` 5, `mubah` 1 (06).
6. **Point rappelé dans 01** : ces contrats sont déconseillés. Qui a le droit d'envoyer un autre à sa place sera vu plus loin dans la partie.
7. **Silences et choix signalés** : 01 (agences), 02 et 05 (droit du travail), 05 (somme de mille pièces), 06 (visas, vols).
8. **Non repris** : 01 (détail des quatre contrats), 02 (moment du paiement), 06 (détail des frais pendant l'attente à La Mecque).

## Anomalies (8 nouvelles)
- 2047 (01) : Mawāhib 569/1096 « أَنْ يُلْزِمَ » ; lire « أَنْ لَا يُلْزِمَ » (21611/1098). Résolue. Le sens s'inverse.
- 2048 (01) : Mawāhib 569/1097 « فِي غَيْرِ الْأَجِيرِ » ; lire « عَيْنِ » (même page). Résolue.
- 2049 (01) : Mawāhib 569/1097 « يَكْفُلْ » ; lire « يُكْمِلْ ». Résolue par le contexte.
- 2050 (01) : al-Dasūqī 21604/561 « الْأَخِيرِ » ; lire « الْأَجِيرِ » (al-Dardīr, même page). Résolue.
- 2051 (01) : ʿUlaysh 21614/724 « بِيَدٍ أَوْ عَوْدًا » ; lire « بَدْءًا وَعَوْدًا » (91/643, 21604/561). Résolue.
- 2052 (04) : Mawāhib 569/1099 « بَرِيدٌ » ; lire « يُرِيدُ ». Résolue par le contexte.
- 2053 (04) : Mawāhib 569/1099 « نَفْسِ الْمَيِّتِ » ; lire « نَفْسِ الْمِيقَاتِ » (même page). Résolue.
- 2054 (06) : ʿUlaysh 21614/726 « وَصَدَفِيَّةٍ » ; lire « وَصُدَّ فِيهِ » (21604/562). Résolue.

Citée aussi : 1974 (02). Dernier n° 2054 (n° 1717 annulé), soit 2 053 anomalies ; prochain n° = 2055. Non résolus : 60, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p2.js, glossaire-p4.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 169 termes.
- `quizstat.js` (tout le cours) : A 2 369 | B 2 364 | C 2 362 | D 2 359. Unité 356 : 21 questions ; dernière réponse : C. Les 21 réponses désignées ont été relues.
- Contrôle du site : 2 313 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 04 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 357 = haj-01-03-08 à -14. Sources : Mawāhib t. 2, à partir de la p. 552 (569/1102) ; al-Dardīr / al-Dasūqī t. 2, à partir de la p. 12 (21604/562) ; al-Kharashī à partir de 91/644 ; al-Mawwāq à partir de 21611/1104 ; ʿUlaysh à partir de 21614/727. À citer : 1975 (08), 1976 (09), 1977 (12) et suivantes.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 356)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 : 7 fiches sur 47
Données : plan-p5.js v1.1 | manifeste.js v1.114 | glossaire-p4.js v1.5 | haj-01-p2.js v1.1
Quiz : A 2 369 | B 2 364 | C 2 362 | D 2 359 ; dernière réponse : C
Anomalies : dernier n° 2054 (n° 1717 annulé) ; prochain n° = 2055 ; alertes en attente : 8
Prochaine unité : 357 = haj-01-03-08 à -14
Textes attendus : aucun (lecture sur Shamela)
```
