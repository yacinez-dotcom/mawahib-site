# Rapport de vérification — unité 324 (2026-12-26) : ce qui rend le jeûne valable (2)

**Unité :** fiches saw-01-03-06, -07, -08, -09, -10, -10b (6 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 419–422 (Shamela 569, pages 969–972).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 521–522 (Shamela 21604, pages 520–521).
**Témoins :** al-Kharashī et al-ʿAdawī (91/600–601) ; al-Mawwāq (21611/1006–1008) ; ʿUlaysh (21614/650–651).

**Fichiers :**
- `data/lecons/saw/saw-01-p3.js` v1.1 (≈ 64 Ko) ;
- `data/glossaire-p3.js` v2.111 (1 terme : سَرْدُ الصَّوْمِ) ; ≈ 192 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite324\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 27 fragments arabes cherchés dans le texte des pages lues : 27 trouvés. Les phrases en français ont été relues, sans outil. Aucune correction n'a été nécessaire après la première rédaction.
2. **Segment sans « ص »** : 10b ; la fiche suit al-Dardīr et les témoins, et l'alerte le dit.
3. **Statuts** : mashhūr : 06, 08, 10 ; shādh : 06 (al-Bayān). Muʿtamad confirmé pour les six. Tarjīḥ d'al-Ḥaṭṭāb : 07, 08, 09. `wajib` 6.
4. **Divergences** : 08 (manger par oubli : al-Ḥaṭṭāb demande une nouvelle intention, al-Dasūqī et al-ʿAdawī non ; la règle pratique ne parle pas de ce cas, les deux avis sont dans la fiche), 09, 10, 10b.
5. **Renvois** : 06 → 08 ; 10 → 05 et 08 ; 10b → 09. Tous existent.
6. **Choix de rédaction** : 09, 10, 10b, mots simples et pudiques.

## Anomalies (1 nouvelle)
- 1872 (08) : Mawāhib 569/971, at-Talqīn cité deux fois sous deux formes : « أَوْ لَا يَنْقَطِعُ » et « وَلَا يُقْطَعُ » ; la seconde convient au sens. Résolue d'après le contexte.

Citées aussi : 1832 (07), 1833 (08). Dernier n° 1872 (n° 1717 annulé), soit 1 871 anomalies ; prochain n° = 1873. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p3.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 138 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 185 | B 2 185 | C 2 185 | D 2 180. Unité 324 : 19 questions ; dernière réponse : A ; aucune position répétée. Les 19 réponses désignées ont été relues.
- Contrôle du site : 2 114 fiches chargées, erreurs 0, anomalies 0 ; rendu des 13 pages de saw-01-03 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 08 regardée à l'écran.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 325 = saw-01-03-11, -12, -13, -14, -14b, -14c (6 fiches). Sources : Mawāhib t. 2, p. 422–424 (569/972–974) ; al-Dardīr / al-Dasūqī t. 1, p. 522–523 (21604/521–522) ; al-Kharashī 91/601–602 ; al-Mawwāq 21611/1008–1010 ; ʿUlaysh 21614/651.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 324)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 ✓ | saw-01-03 : 01 à 10b ✓ (13 fiches sur 26 ; 63 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.105 | glossaire-p3.js v2.111 | saw-01-p1.js v1.4 et p2 v1.3 figés | saw-01-p3.js v1.1
Quiz : A 2 185 | B 2 185 | C 2 185 | D 2 180 ; dernière réponse : A
Anomalies : dernier n° 1872 (n° 1717 annulé) ; prochain n° = 1873 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 325 = saw-01-03-11 à -14c, Mawāhib t. 2, p. 422–424
Textes attendus : aucun (lecture sur Shamela)
```
