# Rapport de vérification — unité 329 (2026-12-27) : ce qui oblige à expier (suite) ; comment expier

**Unité :** fiches saw-01-04-12, -12b, -12c, -12d, -13, -14, -15, -15b (8 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 434–435 (Shamela 569, pages 984–985).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 528–530 (Shamela 21604, pages 527–529).
**Témoins :** al-Kharashī et al-ʿAdawī (91/606–608) ; al-Mawwāq (21611/1021–1023) ; ʿUlaysh (21614/658–662).

**Fichiers :**
- `data/lecons/saw/saw-01-p4.js` v1.2 (≈ 110 Ko) ;
- `data/glossaire-p3.js` v2.114 (1 terme : تَخْيِير) ; ≈ 193 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite329\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : 34 fragments arabes cherchés dans le texte des pages lues : tous trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 12c, le baiser d'adieu : « on rattrape, sans expier », au lieu de « on n'expie pas » ; 15, la réponse de Yaḥyā ibn Yaḥyā et la défense d'al-Qarāfī rendues plus exactement ; 15b, une précision qui ne venait pas des textes retirée.
3. **Segments sans « ص »** : 12b, 12c, 12d, 15b ; les fiches suivent al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 12. Rājiḥ : 12d. Muʿtamad confirmé pour les huit ; en 12b, pour l'usage de jour seulement (al-Bannānī conteste l'usage de nuit). Tarjīḥ d'al-Ḥaṭṭāb : 12. `haram` 3, `wajib` 4, `mandub` 1.
5. **Divergences** : 12 (la gorge ou le ventre), 12b, 12c, 12d, 13, 15b. En 14 et 15, les avis contraires sont dans les avis.
6. **Choix de rédaction** : 12c, 12d, mots simples et pudiques. 15b, la libération d'un esclave est citée sans détail (droit ancien) ; les règles propres à l'esclave et à la personne sous tutelle ne sont pas reprises.
7. **Silences signalés dans les fiches** : 12b, le dentifrice ; 13, le don en argent ou par une association ; 14, l'aliment à donner et le poids du moudd.

## Anomalies (1 nouvelle)
- 1882 (12c) : ʿUlaysh 21614/660 « الثَّابِتُ لِابْنِ الْقَاسِمِ » ; lire « الثَّالِثُ », d'après al-Dasūqī (21604/528). Résolue.

Citée aussi : 1838 (14). Dernier n° 1882 (n° 1717 annulé), soit 1 881 anomalies ; prochain n° = 1883. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p4.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 143 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 216 | B 2 215 | C 2 212 | D 2 209. Unité 329 : 24 questions ; dernière réponse : B ; aucune position répétée. Les 24 réponses désignées ont été relues.
- Contrôle du site : 2 149 fiches chargées, erreurs 0, anomalies 0 ; rendu des 22 pages de saw-01-04 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 14 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 330 = saw-01-04-16, -16b, -16c, -17, -18 (5 fiches), puis la synthèse et l'audit de la partie. Sources : Mawāhib t. 2, p. 436–437 (569/986–987) ; al-Dardīr / al-Dasūqī t. 1, p. 530–531 (21604/529–530) ; al-Kharashī 91/608 ; al-Mawwāq 21611/1023 ; ʿUlaysh 21614/662.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 329)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -03 ✓ | saw-01-04 : 01 à 15b ✓ (22 fiches sur 27 ; 98 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.106 | glossaire-p3.js v2.114 | saw-01-p1.js v1.4, p2 v1.3 et p3 v1.3 figés | saw-01-p4.js v1.2
Quiz : A 2 216 | B 2 215 | C 2 212 | D 2 209 ; dernière réponse : B
Anomalies : dernier n° 1882 (n° 1717 annulé) ; prochain n° = 1883 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 330 = saw-01-04-16 à -18, synthèse et audit, Mawāhib t. 2, p. 436–437
Textes attendus : aucun (lecture sur Shamela)
```
