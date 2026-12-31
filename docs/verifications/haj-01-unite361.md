# Rapport de vérification — unité 361 (2026-12-31) : le testament — la somme, la personne choisie, l'erreur de bonne foi

**Unité :** fiches haj-01-03-32 à -36 (7 fiches, 5 masāʾil).
**Source :** Mawāhib al-Jalīl, t. 3, p. 4–6 (Shamela 569, pages 1113–1115).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 19–20 (Shamela 21604, pages 569–570).
**Témoins :** al-Kharashī et al-ʿAdawī (91/651–652) ; al-Mawwāq (21611/1113, 1117–1120) ; ʿUlaysh (21614/738–741) ; at-Tawḍīḥ (14442/1005–1008).

**Fichiers :**
- `data/lecons/haj/haj-01-p3.js` v1.2 (≈ 139 Ko) ;
- inchangés : le code, le plan, le manifeste, le glossaire (tous les termes étaient déjà définis).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite361\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 51 fragments arabes relevés ; toutes les citations retrouvées dans les pages lues, livre par livre. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr : 35b (al-Kharashī), 36 (al-Ḥaṭṭāb). Muʿtamad confirmé pour six fiches ; **32 : non départagé** (deux lectures).
3. **Tarjīḥ d'al-Ḥaṭṭāb** : 32 (sur l'explication de la phrase, sans choix entre les lectures), 34 (enfant et esclave désignés), 36.
4. **Statuts juridiques** : `wajib` 7.
5. **Divergences principales** : 32 (celui qui part gratuitement) ; 32b (refus du prix habituel) ; 33 (durée de l'attente) ; 34 (enfant demandé par le défunt).
6. **32b et 35b** : phrases absentes du « ص » de Mawāhib ; signalé dans les fiches.
7. **Droit ancien** (esclave) : signalé en 34 et 35.
8. **Corrigé à la relecture** : 35 (l'exemple parlait d'un jeune de seize ans, qui peut être adulte au sens des textes ; il s'agit maintenant d'un enfant) ; 34 (citation d'al-Dardīr coupée par « … » là où le texte est interrompu).

## Anomalies (10 nouvelles)
- 2100 (32b) : ʿUlaysh 21614/739 « الْمُعْتَبَرُ مَالُهُ » ; lire « مَآلُهُ » (sens de la phrase ; règle identique 21604/570). Résolue. Le sens change.
- 2101 (33) : al-ʿAdawī 91/651 « وَهَلْ سُنَّةٌ » ; lire « سَنَةً » (21614/740, 21604/570). Résolue. Le sens change.
- 2102 (34) : Mawāhib 569/1114 « إلَّا إنْ كَانَ الْمَيِّتُ صَرُورَةً » ; lire « إنْ كَانَ » (suite de la phrase ; 14442/1008). Résolue. Le sens s'inverse.
- 2103 (34) : Mawāhib 569/1114 « مُشْتَغِلٌ » et ʿUlaysh 21614/741 « نَقْلٌ » ; lire « مُتَنَفِّلٌ » et « نَفْلٌ ». Résolue d'après le sens, sans autre témoin. Le sens change.
- 2104 (34) : al-Kharashī 91/652 « وَلِمَنْ يُنْفِقَاهَا » ; lire « وَلَمْ يُنْفِقَاهَا » (21604/570). Résolue. Le sens change.
- 2105 (34) : ʿUlaysh 21614/740 « وَالِاسْتِيفَاءِ » ; lire « وَالِاسْتِينَاءِ » (569/1114, 21611/1119). Résolue. Le sens change.
- 2106 (35) : al-Kharashī 91/652 « لَوْ لَمْ يُتْلِفْ الْمَالَ لِنَزْعٍ » ; lire « لَوْ لَمْ يَتْلَفْ الْمَالُ لَنُزِعَ » (21604/570). Résolue. Le sens change.
- 2107 (35) : at-Tawḍīḥ 14442/1008 « الموصي » ; lire « الوصي » (569/1114). Résolue. Le sens change.
- 2108 (35b) : al-Mawwāq 21611/1118 et 1120 (al-Manāsik) prête à Ibn al-Mawwāz l'avis inverse de celui que rapporte Ibn Rushd (21611/1120, 14442/1007). Résolue. Le sens s'inverse.
- 2109 (35b) : al-Dasūqī 21604/570 « لِأَشْهَبَ » ; lire sans doute « لِأَصْبَغَ » (91/652 ; Ibn Rushd, 21611/1120). Résolue d'après Ibn Rushd. Le sens s'inverse.

Citées aussi : 1990 (32), 1991 (32b), 1992 (33), 1993 (34), 1994 (35). Dernier n° 2109 (n° 1717 annulé), soit 2 108 anomalies ; prochain n° = 2110. Non résolues : 64, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p3.js : OK. `verif.js` (haj) : erreurs 0 ; termes des fiches identiques au glossaire (2 175 termes).
- `quizstat.js` (tout le cours) : A 2 391 | B 2 392 | C 2 391 | D 2 391. Unité 361 : 21 questions ; dernière réponse : C.
- Contrôle du site : 2 350 fiches chargées, erreurs 0, anomalies 0 ; rendu des 44 pages de haj-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 34 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 362 = haj-01-03-37 à -39 (3 fiches) et la synthèse haj-01-03-syn, avec l'audit de fin de partie. Sources : Mawāhib t. 3, p. 6–7 (569/1115–1116) ; al-Dardīr / al-Dasūqī t. 2, p. 20–21 (21604/570–571) ; al-Kharashī 91/652–653 ; al-Mawwāq 21611/1120–1122 ; ʿUlaysh à partir de 21614/742 ; at-Tawḍīḥ 14442/994–995, 1005, 1008. À citer : 1995 (37), 1996 (39).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 361)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 : 44 fiches sur 47
Données : plan-p5.js v1.3 | manifeste.js v1.115 | glossaire-p4.js v1.9 | haj-01-p3.js v1.2
Quiz : A 2 391 | B 2 392 | C 2 391 | D 2 391 ; dernière réponse : C
Anomalies : dernier n° 2109 (n° 1717 annulé) ; prochain n° = 2110 ; alertes en attente : 8
Prochaine unité : 362 = haj-01-03-37 à -39, synthèse et audit
Textes attendus : aucun (lecture sur Shamela)
```
