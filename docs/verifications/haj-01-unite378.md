# Rapport de vérification — unité 378 (2026-12-31) : revenir finir son pèlerinage ; fin de haj-01-06

**Unité :** fiches haj-01-06-29 et -29b (2 fiches), synthèse haj-01-06-syn (10 questions), audit de la partie.
**Source :** Mawāhib al-Jalīl, t. 3, p. 89–91 (Shamela 569, pages 1198–1200).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 36 (Shamela 21604, page 586).
**Témoins :** al-Kharashī et al-ʿAdawī (91/673–674) ; al-Mawwāq (21611/1180–1182) ; ʿUlaysh (21614/774–775) ; at-Tawḍīḥ (14442/1062–1064).

**Fichiers :**
- `data/lecons/haj/haj-01-p7.js` v1.2 ;
- `data/glossaire-p4.js` v1.21 (2 termes : la petite sortie et la grande sortie du pèlerinage) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite378\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 2 fiches et de la synthèse
1. **Traçabilité** : les citations arabes des quiz et des avis retenus ont été retrouvées dans les pages lues. Celles de la synthèse viennent du matn du plan. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **29** : le statut `haram` vise les rapports conjugaux et la chasse ; le parfum est déconseillé (Khalīl, al-Ḥaṭṭāb, al-Dardīr), alors qu'al-Moudawwana le range avec ce qui reste interdit, sans rien demander. Signalé dans la fiche.
3. **29b** : la lettre de Khalīl laisse croire que la ʿoumra est pour tous. Al-Ḥaṭṭāb, al-Dardīr, al-Dasūqī, al-ʿAdawī et ʿUlaysh la réservent à celui qui a eu des rapports conjugaux (al-Moudawwana). Seul Ibn al-Ḥājib, suivi par quelques commentateurs, l'étend.
4. **29b, la bête sans rapports conjugaux** : Ibn al-Mawwāz la demande, sauf si l'on est encore à La Mecque ; al-Ḥaṭṭāb retient la distinction de Sanad (avant ou après la fin des mois du pèlerinage).
5. **Statuts juridiques** : `haram` 1, `wajib` 1. Muʿtamad confirmé pour les deux, dont un contre la lettre de Khalīl (29b).

## Audit de la partie haj-01-06
- **Plan et fiches** : 31 segments, 31 fiches, toutes `verifie` ; titres et matn identiques au plan, termes identiques au glossaire (0 écart). Aucun renvoi cassé.
- **Anomalies** : n° 2140 à 2154 (plan) et 2254 à 2308, toutes citées dans leur fiche.
- **Statuts** : `fard` 2, `wajib` 26, `mandub` 2, `haram` 1. **Mashhūr** : 03, 04, 10, 11, 19, 22, 24, 24b, 28, 29b.
- **Muʿtamad** : confirmé pour 30 fiches, dont trois contre la lettre de Khalīl (06, 18 pour la bête, 29b) ; non départagé pour une (15).
- **Quiz** : 103 questions, synthèse comprise ; aucune bonne réponse deux fois de suite à la même place.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités 374 à 377.

## Anomalies (7 nouvelles)
- 2302 (29) : Mawāhib 569/1198 « وَلَمْ يُعِدْ بَعْدَ طَوَافِ السَّعْيِ الْإِفَاضَةَ » ; mots déplacés, lire « وَلَمْ يُعِدْ السَّعْيَ بَعْدَ طَوَافِ الْإِفَاضَةِ » (569/1199). Résolue. Le sens change.
- 2303 (29b) : al-Dardīr 21604/586 « وَيُهْدِيَ إنْ لَمْ يَطَأْ » ; « وَ » manque avant « إنْ » (même page). Résolue. Le sens change.
- 2304 (29b) : Mawāhib 569/1199 « وَقَبْلَهُ » ; lire « وَقَبِلَهُ ». Résolue par le contexte. Le sens change.
- 2305 (29b) : Mawāhib 569/1199 « يُخْتَلَفُ » ; lire « لَمْ يُخْتَلَفْ » (14442/1063). Résolue. Le sens s'inverse.
- 2306 (29b) : ʿUlaysh 21614/775 « الْمُحْرِمِ » ; lire « الْمُحَرَّمِ » (569/1200). Résolue. Le sens change.
- 2307 (29b) : ʿUlaysh 21614/775 « هُدًى » ; lire « هَدْيٌ » (569/1200). Résolue. Le sens change.
- 2308 (29b) : al-ʿAdawī 91/674 « الْحَرَمِ » ; lire « الْمُحَرَّمِ » (569/1200). Résolue. Le sens change.

Citées aussi : 2153, 2154. Dernier n° 2308 (n° 1717 annulé), soit 2 307 anomalies ; prochain n° = 2309. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p7.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 209 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 477 | B 2 477 | C 2 477 | D 2 477. Unité 378 : 16 questions ; dernière réponse : B.
- Contrôle du site : 2 451 fiches chargées, erreurs 0, anomalies 0 ; rendu des 32 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 29b et synthèse regardées à l'écran.

## Verdict
2 fiches et 1 synthèse `verifie`. Partie haj-01-06 complète.

## Suite
Prochaine unité : 379 = squelette de la suite de haj-01, à partir de « وَلِلْحَجِّ حُضُورُ جُزْءِ عَرَفَةَ » (se tenir à ʿArafa, le pilier propre au pèlerinage). Sources : Mawāhib t. 3, à partir de la p. 91 (569/1200) ; al-Dardīr t. 2, à partir de la p. 36 (21604/586) ; al-Kharashī à partir de 91/674 ; al-Mawwāq à partir de 21611/1182 ; ʿUlaysh à partir de 21614/776.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 378)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -06 ✓ (179 fiches)
Données : plan-p5.js v1.5 | manifeste.js v1.119 | glossaire-p4.js v1.21 | haj-01-p6.js v1.3 | haj-01-p7.js v1.2
Quiz : A 2 477 | B 2 477 | C 2 477 | D 2 477 ; dernière réponse : B
Anomalies : dernier n° 2308 (n° 1717 annulé) ; prochain n° = 2309 ; alertes en attente : 8
Prochaine unité : 379 = squelette de la suite de haj-01 (à partir de ʿArafa)
Textes attendus : aucun (lecture sur Shamela)
```
