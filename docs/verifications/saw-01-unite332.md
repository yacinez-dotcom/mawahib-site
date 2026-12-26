# Rapport de vérification — unité 332 (2026-12-27) : les excuses éloignées ; ce que l'on ne peut pas éviter

**Unité :** fiches saw-01-05-09, -10, -11, -11b, -12, -13, -14 (7 fiches), et correction d'une remarque de saw-01-01-11.
**Source :** Mawāhib al-Jalīl, t. 2, p. 438–441 (Shamela 569, pages 988–991).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 532–533 (Shamela 21604, pages 531–532).
**Témoins :** al-Kharashī et al-ʿAdawī (91/611–612) ; al-Mawwāq (21611/1029–1032) ; ʿUlaysh (21614/666–668).

**Fichiers :**
- `data/lecons/saw/saw-01-p5.js` v1.1 (≈ 72 Ko) ;
- `data/lecons/saw/saw-01-p1.js` v1.5 (une seule phrase modifiée, voir plus bas) ;
- inchangés : le glossaire (aucun terme nouveau), le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite332\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 32 fragments arabes, dont 31 cherchés et trouvés dans le texte des pages lues ; le dernier (« أَوْ ذُبَابٍ أَوْ غُبَارِ ») est la leçon du matn chez al-Dardīr, constatée à la lecture. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 10, une phrase trop large sur la maladie remplacée par un renvoi (saw-01-06) ; 11b, une image qui ne venait pas des textes retirée.
3. **Segment sans « ص »** : 11b ; al-Ḥaṭṭāb en parle dans son commentaire de la saignée.
4. **Statuts** : mashhūr : 09, 10. Rājiḥ : 11 (al-Ḥaṭṭāb : « وَأَنَّ قَوْلَهُ الرَّاجِحُ »). Muʿtamad confirmé pour les sept ; en 11, il est **contraire au texte de Khalīl** ; en 13, al-Dardīr juge la règle générale fausse dans plusieurs cas : la fiche en fait un repère, avec ses exceptions. Tarjīḥ d'al-Ḥaṭṭāb : 09 (il penche pour l'avis d'Ashhab, contre l'avis répandu), 11, 11b, 12, 13. `wajib` 6, `mubah` 1.
5. **Divergences** : 09, 10, 13, 14. En 11, les avis contraires sont dans les avis.
6. **Silences signalés dans les fiches** : 11, la prise de sang et le don ; 14, les masques modernes.

## Correction de saw-01-01-11
Le rapport 331 relevait la formule « il expie, sans discussion possible ». Vérification : elle n'était pas inventée. Al-Dardīr écrit « قَطْعًا » (21604/511) et ʿUlaysh « اتِّفَاقًا » (21614/635). Mais al-Dasūqī (21604/531) et ʿUlaysh lui-même (21614/666) citent plus loin l'avis contraire d'Ashhab, qu'al-Ḥaṭṭāb trouve plus clair (569/989). La phrase est donc nuancée : « il expie, et al-Dardīr présente ce point comme certain. Ashhab, pourtant, l'en dispensait ». La règle pratique ne change pas.

## Anomalies (2 nouvelles)
- 1887 (11b) : al-Mawwāq 21611/1032 « وَمُضِيِّهِ عَلَى بَيْتِهِ » ; lire sans doute « نِيَّتِهِ ». Résolue d'après le contexte.
- 1888 (13) : al-Mawwāq 21611/1032 « فِي الْغَرَضِ » ; lire « الْفَرْضِ ». Résolue d'après le contexte.

Citées aussi : 1840 (09), 1841 (14). Dernier n° 1888 (n° 1717 annulé), soit 1 887 anomalies ; prochain n° = 1889. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, saw-01-p5.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 144 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 234 | B 2 232 | C 2 230 | D 2 226. Unité 332 : 21 questions ; dernière réponse : B ; aucune position répétée. Les 21 réponses désignées ont été relues.
- Contrôle du site : 2 169 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 pages de saw-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 11 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 333 = saw-01-05-15, -15b, -15c, -15d (4 fiches), puis la synthèse et l'audit de la partie. Sources : Mawāhib t. 2, p. 441 (569/991–992) ; al-Dardīr / al-Dasūqī t. 1, p. 533–534 (21604/532–533) ; al-Kharashī 91/612 ; al-Mawwāq 21611/1033 ; ʿUlaysh 21614/669.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 332)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -04 ✓ | saw-01-05 : 01 à 14 ✓ (15 fiches sur 19 ; 118 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.107 | glossaire-p3.js v2.115 | saw-01-p1.js v1.5, p2, p3 et p4 v1.3 figés | saw-01-p5.js v1.1
Quiz : A 2 234 | B 2 232 | C 2 230 | D 2 226 ; dernière réponse : B
Anomalies : dernier n° 1888 (n° 1717 annulé) ; prochain n° = 1889 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 333 = saw-01-05-15 à -15d, synthèse et audit, Mawāhib t. 2, p. 441
Textes attendus : aucun (lecture sur Shamela)
```
