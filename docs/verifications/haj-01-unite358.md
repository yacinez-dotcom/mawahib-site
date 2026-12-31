# Rapport de vérification — unité 358 (2026-12-31) : l'argent épuisé ou perdu, la maladie, l'année avancée, la visite à Médine

**Unité :** fiches haj-01-03-15 à -20 (7 fiches, 6 masāʾil).
**Source :** Mawāhib al-Jalīl, t. 2, p. 554–556 (Shamela 569, pages 1104–1106).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 14–16 (Shamela 21604, pages 564–566).
**Témoins :** al-Kharashī et al-ʿAdawī (91/646–647) ; al-Mawwāq (21611/1107–1110) ; ʿUlaysh (21614/730–731) ; at-Tawḍīḥ, t. 2, p. 500–505 (14442/998–1000, 1003).

**Fichiers :**
- `data/lecons/haj/haj-01-p2.js` v1.3 (≈ 172 Ko) ;
- `data/glossaire-p4.js` v1.7 (1 terme : زِيَارَة) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite358\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 60 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues, livre par livre. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr : 18, même si l'héritage est partagé (al-Kharashī). Muʿtamad confirmé pour les sept ; pour 20, le cas « sans excuse » reste discuté.
3. **Tarjīḥ d'al-Ḥaṭṭāb** : 15 (contre as-Shāmil), 16 (les remèdes).
4. **Divergences principales** : 16 (al-Dardīr limite la règle au contrat sans année fixée ; al-Ḥaṭṭāb n'en parle pas) ; 17 (qui paie le retour de celui qui a continué) ; 20 (retourner à Médine ou non).
5. **Statuts juridiques** : `wajib` 6, `mubah` 1 (19 ; « déconseillé » pour certains, signalé).
6. **17b** : phrase absente du « ص » de Mawāhib ; signalé dans la fiche.
7. **Silences signalés** : 15 (rien à avancer), 16 (assurances), 17 (police). 18 ne tranche aucun héritage réel.
8. **Corrigé à la relecture** : 17 (« il jure », sans formule ajoutée) ; 18 (« chacun rend de quoi payer », absent des textes, retiré).

## Anomalies (11 nouvelles)
- 2065 (16) : al-Dasūqī 21604/564 « يُطَالِبُ » ; lire « يُطَالَبُ » (21604/565). Résolue. Le sens change.
- 2066 (16) : al-Kharashī 91/646 « لِخَطَأٍ عَدَدٌ » ; lire « لِخَطَأِ عَدَدٍ » (21614/730). Résolue.
- 2067 (17) : « وَهُوَ أَحْسَنُ » prêté à Ibn Yūnus sur le premier avis (91/647) ; Mawāhib (569/1105) et at-Tawḍīḥ (14442/999) le rangent avec le second. **Non résolue** ; la règle pratique n'en dépend pas.
- 2068 (17) : al-ʿAdawī 91/647 « جَمَعَ الثُّلُثَ » ; lire « جَمِيعَ الثُّلُثِ » (569/1105, 14442/999). Résolue.
- 2069 (17) : ʿUlaysh 21614/730 « مُسْتَأْجَرِهِ » ; lire « مُسْتَأْجِرِهِ » (21604/565). Résolue. Le sens s'inverse.
- 2070 (17b) : al-ʿAdawī 91/647 « عَلَى الْأَجِيرِ بَعْدَ أَنْ » ; lire « عَلَى الْآجِرِ بَعْدُ إنْ » (phrase de Khalīl). Résolue. Le sens s'inverse.
- 2071 (19) : ʿUlaysh 21614/731 « عَدَمِ الشَّرْطِ » ; lire « عَامِ الشَّرْطِ » (même page). Résolue. Le sens change.
- 2072 (19) : al-Dardīr 21604/565 « بِالْجُمْلَةِ » ; lire « بِالْجُمُعَةِ » (91/647, 21614/731). Résolue. Le sens change.
- 2073 (19) : Mawāhib 569/1106 « يُجْزَ بِهِ » ; lire « يُجْزِئُهُ » (14442/1003, 21611/1110). Résolue.
- 2074 (19) : Mawāhib 569/1106 « مُفْتَرِقَةٌ إلَى أَجَلِهِ » ; peut-être « مُفْتَقِرَةٌ إلَى أَجَلٍ ». **Non résolue** (aucun témoin) ; la fiche ne s'appuie pas dessus.
- 2075 (20) : ʿUlaysh 21614/731 « ابْنُ زَيْدٍ » ; lire « ابْنُ أَبِي زَيْدٍ » (21611/1110, 14442/1003). Résolue.

Citées aussi : 1979 (18), 1980 (19), 1981 (20). Dernier n° 2075 (n° 1717 annulé), soit 2 074 anomalies ; prochain n° = 2076. Non résolues : 63, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p2.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; glossaire : doublons 0, 2 172 termes ; termes des fiches identiques au glossaire.
- `quizstat.js` (tout le cours) : A 2 378 | B 2 376 | C 2 375 | D 2 373. Unité 358 : 21 questions ; dernière réponse : C.
- Contrôle du site : 2 329 fiches chargées, erreurs 0, anomalies 0 ; rendu des 23 pages de haj-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 17 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 359 = haj-01-03-21 à -26. Sources : Mawāhib t. 2, à partir de la p. 556 (569/1106 et suivantes) ; al-Dardīr / al-Dasūqī t. 2, à partir de la p. 16 (21604/566) ; al-Kharashī à partir de 91/647 ; al-Mawwāq à partir de 21611/1110 ; ʿUlaysh à partir de 21614/731 ; at-Tawḍīḥ 14442/1001–1004. `haj-01-p2.js` approche de 200 Ko : ouvrir `haj-01-p3.js` (et l'ajouter au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 358)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 : 23 fiches sur 47
Données : plan-p5.js v1.1 | manifeste.js v1.114 | glossaire-p4.js v1.7 | haj-01-p2.js v1.3
Quiz : A 2 378 | B 2 376 | C 2 375 | D 2 373 ; dernière réponse : C
Anomalies : dernier n° 2075 (n° 1717 annulé) ; prochain n° = 2076 ; alertes en attente : 8
Prochaine unité : 359 = haj-01-03-21 à -26
Textes attendus : aucun (lecture sur Shamela)
```
