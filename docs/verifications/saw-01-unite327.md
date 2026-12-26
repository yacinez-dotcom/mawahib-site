# Rapport de vérification — unité 327 (2026-12-27) : quand on doit rattraper (1)

**Unité :** fiches saw-01-04-01, -02, -03, -03b, -03c, -04, -05 (7 fiches). Début de la partie saw-01-04.
**Source :** Mawāhib al-Jalīl, t. 2, p. 427–430 (Shamela 569, pages 977–980).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 525–527 (Shamela 21604, pages 524–526).
**Témoins :** al-Kharashī et al-ʿAdawī (91/604–605) ; al-Mawwāq (21611/1015–1018) ; ʿUlaysh (21614/655–657).

**Fichiers :**
- `data/lecons/saw/saw-01-p4.js` v1.0 (nouveau, ≈ 36 Ko) ;
- `data/manifeste.js` v1.106 (ajout de saw-01-p4.js ; saw-01-p3.js figé) ;
- inchangés : le glossaire (aucun terme nouveau), le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite327\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 33 fragments arabes cherchés dans le texte des pages lues : 33 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 02, l'avis rapporté par Ibn ʿArafa complété (il vise les deux cas) ; 03, une attribution à al-Burzulī retirée, son texte étant une comparaison qui ne tranche pas clairement.
3. **Segments sans « ص »** : 03b et 03c ; les fiches suivent al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 03, 04 (deux avis). Muʿtamad confirmé pour les sept ; en 04, pour l'oubli, il est contraire au texte de Khalīl et la règle pratique le suit. Tarjīḥ d'al-Ḥaṭṭāb : 04. `wajib` 7.
5. **Divergences** : dans les sept fiches, sauf 03b qui n'a que des précisions. À noter : 02 (celui qui verse l'eau doit-il expier ?), 03 (le jeûne non obligatoire), 04 (celui que l'on a forcé).
6. **Choix de rédaction** : 02, mots simples et pudiques, l'alerte le dit ; la fiche précise que la femme n'a commis aucune faute. 03c, les textes ne parlent pas des calendriers ni des applications : l'alerte le dit.

## Anomalies (3 nouvelles)
- 1877 (03) : al-Dasūqī 21604/525 « النَّقْلَ يُخَالِفُ الْفَرْضَ » ; lire sans doute « النَّفْلَ ». Résolue d'après le contexte.
- 1878 (04) : Mawāhib 569/979, citation d'at-Talqīn « فَيَلْزَمُ قَضَاؤُهُ مَعَ الْعُذْرِ » ; il manque sans doute « عَدَمِ ». Résolue d'après la suite de la phrase.
- 1879 (04) : al-Dardīr 21604/526 « الْخَمِيسَ الْمَنْظُورَ » ; lire « الْمَنْذُورَ », d'après al-Dasūqī (même page) et ʿUlaysh (21614/656). Résolue.

Dernier n° 1879 (n° 1717 annulé), soit 1 878 anomalies ; prochain n° = 1880. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p4.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 139 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 204 | B 2 204 | C 2 201 | D 2 198. Unité 327 : 22 questions ; dernière réponse : C ; aucune position répétée. Les 22 réponses désignées ont été relues.
- Contrôle du site : 2 134 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 04 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 328 = saw-01-04-06, -06b, -07, -08, -09, -10 (et 11 si la place le permet). Sources : Mawāhib t. 2, p. 430–433 (569/980–983) ; al-Dardīr / al-Dasūqī t. 1, p. 527–528 (21604/526–527) ; al-Kharashī 91/605–606 ; al-Mawwāq 21611/1018 ; ʿUlaysh 21614/657–658.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 327)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -03 ✓ | saw-01-04 : 01 à 05 ✓ (7 fiches sur 27 ; 83 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.106 | glossaire-p3.js v2.112 | saw-01-p1.js v1.4, p2 v1.3 et p3 v1.3 figés | saw-01-p4.js v1.0
Quiz : A 2 204 | B 2 204 | C 2 201 | D 2 198 ; dernière réponse : C
Anomalies : dernier n° 1879 (n° 1717 annulé) ; prochain n° = 1880 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 328 = saw-01-04-06 et suivantes, Mawāhib t. 2, p. 430–433
Textes attendus : aucun (lecture sur Shamela)
```
