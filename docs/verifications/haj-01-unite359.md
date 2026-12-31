# Rapport de vérification — unité 359 (2026-12-31) : l'envoyé qui ne respecte pas le contrat

**Unité :** fiches haj-01-03-21 à -26 (7 fiches, 6 masāʾil).
**Source :** Mawāhib al-Jalīl, t. 2, p. 556–559 (Shamela 569, pages 1106–1109).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 16–17 (Shamela 21604, pages 566–567).
**Témoins :** al-Kharashī et al-ʿAdawī (91/647–649) ; al-Mawwāq (21611/1110–1114) ; ʿUlaysh (21614/731–735) ; at-Tawḍīḥ (14442/1001–1004).

**Fichiers :**
- `data/lecons/haj/haj-01-p3.js` v1.0 (nouveau, ≈ 48 Ko) ; `haj-01-p2.js` figé ;
- `data/manifeste.js` v1.115 (ajout de `haj-01-p3.js`) ;
- `data/glossaire-p4.js` v1.8 (2 termes : إِفْرَاد, قِرَان) ;
- `data/plan-p5.js` v1.2 (titre de haj-01-03-24 précisé : l'ancien laissait croire qu'un pèlerinage manqué annule le contrat même sans année fixée ; al-Dardīr et al-Dasūqī disent le contraire) ;
- inchangé : le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite359\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 59 fragments arabes relevés par l'outil ; toutes les citations retrouvées dans les pages lues, livre par livre. Restent des mots isolés et des corrections proposées, présentés comme tels. Les phrases en français ont été relues, sans outil.
2. **Statuts** : aucun mashhūr donné dans les passages. Muʿtamad confirmé pour 21 à 25b ; **26 : non départagé** (deux lectures).
3. **Tarjīḥ d'al-Ḥaṭṭāb** : 22, 23, 24, 25, 25b, 26 (un conseil, sans choix entre les lectures).
4. **Divergences principales** : 24 (pèlerinage laissé sans excuse) ; 25 (pèlerinage seul au lieu d'une ʿoumra en plus) ; 26 (liaison inversée chez al-Kharashī).
5. **Statuts juridiques** : `wajib` 6, `haram` 1 (25). Le texte dit surtout « accepté » ou « non accepté » ; signalé en 21.
6. **Silences signalés** : 25b (qui paie le second voyage). 24 et 25 ne tranchent aucun cas réel.

## Anomalies (10 nouvelles)
- 2076 (21) : al-Mawwāq 21611/1110 « فَيُجْزِئَهُ » (second) ; lire « فَلَا يُجْزِئُهُ » (14442/1004). Résolue. Le sens s'inverse.
- 2077 (23) : al-Kharashī 91/648 « وَفَاتَ رَدُّ الْمَالِ » ; lire « رَدَّ الْمَالَ » (14442/1003). Résolue. Le sens change.
- 2078 (24) : ʿUlaysh 21614/733 « الْقَابِلُ » ; lire « لِقَابِلٍ » (21604/566). Résolue.
- 2079 (25) : al-ʿAdawī 91/649 « لَمْ يَجُزْ » ; lire « لَمْ يُجْزِ » (même page). Résolue. Le sens change.
- 2080 (25b) : ʿUlaysh 21614/734 « أَوْ تُفْسَخُ » ; lire « وَلَا تُفْسَخُ » (21604/567). Résolue. Le sens s'inverse.
- 2081 (26) : Mawāhib 569/1109 « وَأَرَى » ; lire « وَرَأَى » (14442/1002). Résolue d'après le sens.
- 2082 (26) : Mawāhib 569/1109 « بَلْ لَا خِلَافَ، قَوْلٌ آخَرَ » : mots manquants ; l'avis visé est identifié (14442/1002). Résolue pour le sens ; mots exacts inconnus.
- 2083 (26) : ʿUlaysh 21614/734 « الْمُصَنِّفِ » ; lire « الْمَذْهَبِ » (569/1109, 91/649). Résolue.
- 2084 (26) : al-Kharashī 91/649 : liaison inversée entre les deux lectures et l'annulation ; corrigée par al-Bannānī (21604/567) et al-ʿAdawī. Résolue. Le sens s'inverse.
- 2085 (26) : al-Kharashī 91/649 « فَأَنْفَقَ » ; lire « فَاتُّفِقَ » (même page). Résolue. Le sens change.

Citées aussi : 1982 (21), 1983 (23), 1984 (24, 25), 1985 (26). Dernier n° 2085 (n° 1717 annulé), soit 2 084 anomalies ; prochain n° = 2086. Non résolues : 63, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p3.js et tous les fichiers de `data/` : OK. `verif.js` (haj) : erreurs 0 ; glossaire : doublons 0, 2 174 termes ; termes des fiches identiques au glossaire.
- `quizstat.js` (tout le cours) : A 2 381 | B 2 381 | C 2 381 | D 2 380. Unité 359 : 21 questions ; dernière réponse : A.
- Contrôle du site : 2 336 fiches chargées, erreurs 0, anomalies 0 ; rendu des 30 pages de haj-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 26 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 360 = haj-01-03-27 à -31 (7 fiches). Sources : Mawāhib t. 3, à partir de la p. 2 (569/1110 et suivantes) ; al-Dardīr / al-Dasūqī t. 2, p. 17–19 (21604/567 et suivantes) ; al-Kharashī à partir de 91/649 ; al-Mawwāq à partir de 21611/1114 ; ʿUlaysh à partir de 21614/735. À citer : 1986 (27), 1987 (28), 1988 (29).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 359)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 ✓ (14 fiches) | haj-01-02 ✓ (20 fiches) | haj-01-03 : 30 fiches sur 47
Données : plan-p5.js v1.2 | manifeste.js v1.115 | glossaire-p4.js v1.8 | haj-01-p3.js v1.0
Quiz : A 2 381 | B 2 381 | C 2 381 | D 2 380 ; dernière réponse : A
Anomalies : dernier n° 2085 (n° 1717 annulé) ; prochain n° = 2086 ; alertes en attente : 8
Prochaine unité : 360 = haj-01-03-27 à -31
Textes attendus : aucun (lecture sur Shamela)
```
