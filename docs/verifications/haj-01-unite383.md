# Vérification — unité 383 : fin de haj-01-08 (16 à 18, synthèse) et début de haj-01-09 (01 à 05)

**Source :** Mawāhib al-Jalīl, t. 3, p. 107–109 (Shamela 569, pages 1216–1218).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 40–41 (Shamela 21604, pages 590–591).
**Témoins :** al-Kharashī et al-ʿAdawī (91/679–680) ; al-Mawwāq (21611/1196–1199) ; ʿUlaysh (21614/787–789) ; at-Tawḍīḥ (14442/1056, 1078–1079).

**Fichiers :**
- `data/lecons/haj/haj-01-p8.js` v1.2 ;
- `data/glossaire-p4.js` v1.24 (1 terme : l'angle yéménite) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite383\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Celles de la synthèse viennent du matn du plan ou de fiches déjà contrôlées. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **08-16, 08-17, 08-18, 09-03** : sans commentaire d'al-Ḥaṭṭāb ; signalé dans chaque fiche.
3. **08-17** : al-Dasūqī explique « الحرم » par la grande mosquée ; al-Moudawwana et ʿUlaysh parlent du territoire sacré. Divergence signalée.
4. **09-01** : muʿtamad contre la lettre de Khalīl : marcher est obligatoire (al-Dardīr, al-Ḥaṭṭāb). Les textes parlent de montures et de porteurs ; la fiche précise qu'ils ne citent pas le fauteuil roulant.
5. **09-04** : non départagé ; préférence de plusieurs savants pour la permission (al-Dasūqī, al-ʿAdawī). Les vers rapportés par al-Ḥaṭṭāb sont résumés, non cités.
6. **09-05** : muʿtamad contre la lettre de Khalīl : « Dieu est le plus grand » se dit aussi avec le baiser (al-Dardīr, al-Ḥaṭṭāb).
7. **Statuts juridiques** : `mandub` 3, `wajib` 2, `sunna` 2, `mubah` 1. Muʿtamad confirmé pour 7, non départagé pour 1 (09-04).

**Corrigé avant livraison :** scène de la fiche 09-03, où le personnage levait la main vers la Pierre, ce que la fiche 09-05 déconseille.

## Audit de la partie haj-01-08
- 19 segments, 19 fiches, toutes `verifie` ; titres et matn identiques au plan ; termes identiques au glossaire (0 écart).
- Statuts : `sunna` 4, `mandub` 11, `mubah` 1, `wajib` 3. Muʿtamad confirmé pour 18, non départagé pour 1 (12).
- Aucune bonne réponse deux fois de suite à la même place.

## Anomalies (3 nouvelles)
- 2361 (08-17) : at-Tawḍīḥ 14442/1056 « المحرم » ; lire « الْحَرَمَ » (21611/1196). Résolue. Le sens change.
- 2362 (08-17) : ʿUlaysh 21614/787 « بِالْإِعْلَامِ » ; lire « بِالْأَعْلَامِ ». Résolue par le contexte. Le sens change.
- 2363 (09-05) : al-Kharashī 91/680 « الْإِشَارَةَ مَعَ التَّقْبِيلِ » ; lire « مَعَ التَّكْبِيرِ » (569/1218). Résolue. Le sens change.

Citées aussi : 2321, 2322, 2323. Dernier n° 2363 (n° 1717 annulé), soit 2 362 anomalies ; prochain n° = 2364. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p8.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 214 termes.
- `quizstat.js` (tout le cours) : A 2 505 | B 2 505 | C 2 505 | D 2 505. Unité 383 : 32 questions ; dernière réponse : B.
- Contrôle du site : 2 483 fiches chargées, erreurs 0, anomalies 0 ; rendu des 9 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 09-05 regardée à l'écran.

## Verdict
8 fiches et 1 synthèse `verifie`. Partie haj-01-08 complète ; haj-01-09 : 5 fiches sur 31.

## Suite
Prochaine unité : 384 = haj-01-09-06 à -13. Sources : Mawāhib 569/1218–1219 ; al-Dardīr 21604/591.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 383)
```
Livre du pèlerinage : [█████████████░░░░░░░] 67 % (203 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -08 ✓ (206 fiches) | haj-01-09 : 5 sur 31
Données : plan-p5.js v1.6 | manifeste.js v1.120 | glossaire-p4.js v1.24 | haj-01-p7.js v1.3 | haj-01-p8.js v1.2
Quiz : A 2 505 | B 2 505 | C 2 505 | D 2 505 ; dernière réponse : B
Anomalies : dernier n° 2363 (n° 1717 annulé) ; prochain n° = 2364 ; alertes en attente : 8
Prochaine unité : 384 = haj-01-09-06 à -13
Textes attendus : aucun (lecture sur Shamela)
```
