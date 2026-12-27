# Rapport de vérification — unité 339 (2026-12-27) : fin du vœu ; synthèse, audit ; fin du bāb saw-01

**Unité :** fiches saw-01-07-06, -07, -08, -08b, -08c, -09 (6 fiches) et synthèse saw-01-07-syn (tableau des 14 règles, quiz de 10 questions). **La partie saw-01-07 est terminée, et avec elle le bāb saw-01 (le jeûne) : 159 fiches sur 159.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 452–454 (Shamela 569, pages 1002–1004).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 539–541 (Shamela 21604, pages 538–540).
**Témoins :** al-Kharashī et al-ʿAdawī (91/618–620) ; al-Mawwāq (21611/1048–1051) ; ʿUlaysh (21614/680–684).

**Fichiers :**
- `data/lecons/saw/saw-01-p7.js` v1.1 (≈ 73 Ko) ; figé ;
- `data/lecons/saw/saw-01-p6.js` v1.4 : une précision dans saw-01-06-09b (voir plus bas) ;
- inchangés : le code, le plan, le manifeste (v1.109), le glossaire (v2.121 ; aucun terme nouveau).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite339\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 30 fragments arabes, tous constatés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 07, une question de quiz proposait une réponse qu'aucun texte lu ne donne ; elle est remplacée par un cas cité par al-Ḥaṭṭāb. 06, une phrase sans source retirée. 08c, la position d'al-Bannānī ajoutée.
3. **Segments sans « ص »** : 08b, 08c ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 07, 08. Muʿtamad confirmé pour les six. `wajib` 5, `mandub` 1 (08b).
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 09, la règle s'étend aux jeûnes que l'épouse s'est imposés.
6. **Divergences** : 06, 07, 08, 08b, 08c, 09.
7. **Sujet intime (09)** : mots simples ; la fiche précise qu'elle ne donne à personne le droit de forcer son épouse. Ce qui concerne les femmes esclaves (droit ancien) n'est pas repris.

## Fiche précédente précisée
- saw-01-06-09b : celui qui, chez lui, jeûne un ramadan en voulant rattraper l'ancien. La fiche laissait deux avis ouverts. Al-Dardīr tranche p. 541 (21604/540) : « الرَّاجِحُ », la journée compte pour le ramadan présent. Le statut de cet avis passe à `rajih` ; l'avis contraire, jugé exact par d'autres, reste cité.

## Audit de la partie saw-01-07
- **Plan et fiches** : 14 segments, 14 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi cassé.
- **Anomalies** : n° 1846 à 1850 (plan) et 1903 à 1908, toutes citées dans leur fiche.
- **Statuts** : `wajib` 12, `mubah` 1, `mandub` 1. **Muʿtamad** : confirmé pour les 14. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, 09.
- **Quiz** : 52 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

## Bilan du bāb saw-01
Le même audit a été relancé sur les sept parties : 159 fiches et 7 synthèses, 0 écart avec le plan et le glossaire, 0 renvoi cassé, 590 questions sans position répétée.

| Partie | Fiches | Questions |
|---|---|---|
| 01 Comment on sait que le ramadan commence | 28 | 113 |
| 02 Recommandé et déconseillé | 22 | 88 |
| 03 Les conditions du jeûne | 26 | 92 |
| 04 Rattraper et expier | 27 | 92 |
| 05 Les excuses ; rien à rattraper | 19 | 67 |
| 06 Voyage, maladie, rattrapage | 23 | 86 |
| 07 Le vœu | 14 | 52 |

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités précédentes.

## Anomalies (3 nouvelles)
- 1906 (06) : al-Mawwāq 21611/1049 « الْفِرَارُ » ; lire « الْفِطْرُ », d'après la Mudawwana citée par al-Ḥaṭṭāb (569/1002). Résolue.
- 1907 (06) : ʿUlaysh 21614/681 « نِصَابًا » ; lire « نَصًّا ». Résolue.
- 1908 (07) : al-Dasūqī 21604/539 « يَوْمَ الْجُمُعَةِ كُلِّهَا » ; lire « الْجُمُعَةَ كُلَّهَا », d'après al-Mawwāq (21611/1049). Résolue.

Citées aussi : 1848 (06), 1849 (08), 1850 (09). Dernier n° 1908 (n° 1717 annulé), soit 1 907 anomalies ; prochain n° = 1909. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p7.js, saw-01-p6.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 153 termes.
- `quizstat.js` (tout le cours) : A 2 273 | B 2 271 | C 2 271 | D 2 267. Unité 339 : 28 questions (18 + synthèse 10) ; dernière réponse : D. Les 28 réponses désignées ont été relues.
- Contrôle du site : 2 210 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
6 fiches et 1 synthèse `verifie`. Partie saw-01-07 et bāb saw-01 clos.

## Suite
Prochaine unité : 340 = plan détaillé du bāb saw-02 (la retraite à la mosquée, الِاعْتِكَاف). Sources : Mawāhib t. 2, p. 454–464 (569/1004–1014) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 541 (21604/540).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 339)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches, 7 synthèses) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.109 | glossaire-p3.js v2.121 | saw-01-p1 à p7 figés (p6 v1.4)
Quiz : A 2 273 | B 2 271 | C 2 271 | D 2 267 ; dernière réponse : D
Anomalies : dernier n° 1908 (n° 1717 annulé) ; prochain n° = 1909 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 340 = plan du bāb saw-02 (la retraite à la mosquée)
Textes attendus : aucun (lecture sur Shamela)
```
