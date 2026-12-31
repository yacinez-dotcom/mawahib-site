# Vérification — unité 387 : Zamzam, les ablutions pour les trajets, synthèse et contrôle de haj-01-09

**Source :** Mawāhib al-Jalīl, t. 3, p. 115–117 (Shamela 569, pages 1224–1226).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 43 (Shamela 21604, page 593).
**Témoins :** al-Kharashī et al-ʿAdawī (91/684) ; al-Mawwāq (21611/1208–1210) ; ʿUlaysh (21614/794–795).

**Fichiers :** `data/lecons/haj/haj-01-p9.js` v1.2. Inchangés : le code, le plan, le manifeste, le glossaire (aucun nouveau terme).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite387\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 2 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Celles de la synthèse viennent du matn du plan. Les phrases en français ont été relues, sans outil.
2. **30** : la valeur de la parole sur l'eau de Zamzam est discutée ; la fiche le dit. Une alerte ajoute que cette eau ne remplace pas un traitement : précaution de rédaction, non tirée des textes.
3. **31** : recommandé, et non obligatoire (Khalīl, al-Dardīr, al-Ḥaṭṭāb).
4. **Statuts juridiques** : `mandub` 2. Muʿtamad confirmé pour les deux.

## Audit de la partie haj-01-09
- **Plan et fiches** : 31 segments, 31 fiches, toutes `verifie` ; titres et matn identiques au plan, termes identiques au glossaire (0 écart).
- **Anomalies** : n° 2322 à 2339 (plan) et 2363 à 2374, toutes citées dans leur fiche ou dans celle qu'elles concernent.
- **Statuts** : `wajib` 3, `sunna` 10, `mandub` 16, `mubah` 1, `makruh` 1. **Mashhūr** : 01, 07, 14, 16, 22, 25, 27.
- **Muʿtamad** : confirmé pour 30 fiches (14 : pour les tours obligatoires) ; non départagé pour une (04).
- **Quiz** : 103 questions, synthèse comprise ; aucune bonne réponse deux fois de suite à la même place.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités 383 à 386.

## Anomalies (1 nouvelle)
- 2374 (30) : Mawāhib 569/1225 « لَا يَصْلُحُ لِلِاحْتِجَاجِ بِهِ » ; al-Kharashī 91/684 « إنَّهُ يَصْلُحُ لِلِاحْتِجَاجِ بِهِ ». Résolue en faveur d'al-Kharashī, que le contexte appuie. Le sens s'inverse.

Citées aussi : 2338, 2339. Dernier n° 2374 (n° 1717 annulé), soit 2 373 anomalies ; prochain n° = 2375. Non résolues : 66, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p9.js : OK. `verif.js` (haj) : erreurs 0 ; 2 221 termes.
- `quizstat.js` (tout le cours) : A 2 527 | B 2 527 | C 2 527 | D 2 527. Unité 387 : 16 questions ; dernière réponse : C.
- Contrôle du site : 2 509 fiches chargées, erreurs 0, anomalies 0 ; rendu des 3 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
2 fiches et 1 synthèse `verifie`. Partie haj-01-09 complète.

## Suite
Prochaine unité : 388 = squelette de la suite de haj-01, à partir de « وَخُطْبَةٌ بَعْدَ ظُهْرِ السَّابِعِ » (569/1226) jusqu'à la fin du faṣl (569/1249, avant « فَصْلٌ حَرُمَ بِالْإِحْرَامِ »). Annoncé avec cette unité, le plan est laissé seul dans la suivante, car il est long (environ 60 lemmes du « ص », plus ceux qui n'en ont pas). Croisement : al-Dardīr 21604/593–604. Pages 569/1226–1320 déjà lues par l'outil.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 387)
```
Livre du pèlerinage : [██████████████░░░░░░] 70 % (211 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -09 ✓ (237 fiches)
Données : plan-p5.js v1.6 | manifeste.js v1.121 | glossaire-p4.js v1.27 | haj-01-p8.js v1.4 | haj-01-p9.js v1.2
Quiz : A 2 527 | B 2 527 | C 2 527 | D 2 527 ; dernière réponse : C
Anomalies : dernier n° 2374 (n° 1717 annulé) ; prochain n° = 2375 ; alertes en attente : 8
Prochaine unité : 388 = plan de la suite (de Minā aux tours d'adieu)
Textes attendus : aucun (lecture sur Shamela)
```
