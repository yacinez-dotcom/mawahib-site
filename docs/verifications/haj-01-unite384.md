# Vérification — unité 384 : invoquer Dieu, presser le pas, Ṣafā et Marwa (haj-01-09-06 à -13)

**Source :** Mawāhib al-Jalīl, t. 3, p. 109–110 (Shamela 569, pages 1218–1219).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 41 (Shamela 21604, page 591).
**Témoins :** al-Kharashī et al-ʿAdawī (91/680–681) ; al-Mawwāq (21611/1199–1202) ; ʿUlaysh (21614/789–791) ; at-Tawḍīḥ (14442/1080–1082, 1085–1086).

**Fichiers :**
- `data/lecons/haj/haj-01-p8.js` v1.3 (≈ 184 Ko : la prochaine unité ouvrira un nouveau fichier) ;
- `data/glossaire-p4.js` v1.25 (2 termes : presser le pas, Ṣafā et Marwa) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite384\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **07, 11, 13** : sans commentaire d'al-Ḥaṭṭāb ; signalé dans chaque fiche.
3. **12, le sens du trajet** : à l'aller seulement (al-Dardīr) ; à l'aller et au retour (al-Bannānī, dont al-Dasūqī signale les preuves). La fiche suit al-Dardīr et signale le désaccord.
4. **12, le point de départ** : un peu avant le repère (al-Ḥaṭṭāb, Sanad) ou au repère (Ibn ʿArafa, al-Mawwāq). Divergence signalée.
5. **13** : invocation sur les collines (al-Dardīr) ou pendant tout le trajet (al-Dasūqī). Divergence signalée.
6. **Lieux actuels** : les fiches 11 et 12 disent que les textes ne décrivent pas les bâtiments d'aujourd'hui.
7. **Statuts juridiques** : `sunna` 8. Muʿtamad confirmé pour les 8.

**Corrigé avant livraison :** des détails de l'histoire de Hājar, absents des pages lues, retirés des scènes 11 et 12 ; une phrase de la fiche 06 attribuée à Mālik au lieu de ʿUlaysh ; une affirmation sur la disparition du creux (12), non fondée sur les textes.

## Anomalies (3 nouvelles)
- 2364 (07) : at-Tawḍīḥ 14442/1080 « بالثوب » ; lire « بِالْوَثْبِ » (91/680). Résolue. Le sens change.
- 2365 (07) : at-Tawḍīḥ 14442/1080 « بعيد » ; lire « يُعِيدُ ». Résolue par le contexte. Le sens change.
- 2366 (12) : al-ʿAdawī 91/681 « الْأَنْصَابِ » (les idoles) ; Mawāhib 569/1219 « الِانْصِبَابِ » (la descente). Résolue en faveur de Mawāhib. Le sens change.

Citées aussi : 2324 à 2327. Dernier n° 2366 (n° 1717 annulé), soit 2 365 anomalies ; prochain n° = 2367. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p8.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 216 termes.
- `quizstat.js` (tout le cours) : A 2 511 | B 2 511 | C 2 511 | D 2 511. Unité 384 : 24 questions ; dernière réponse : B.
- Contrôle du site : 2 491 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 12 regardée à l'écran.

## Verdict
8 fiches `verifie`. Partie haj-01-09 : 13 fiches sur 31.

## Suite
Prochaine unité : 385 = haj-01-09-14 à -21, dans un nouveau fichier `haj-01-p9.js`. Sources : Mawāhib 569/1219–1222 ; al-Dardīr 21604/591–592.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 384)
```
Livre du pèlerinage : [██████████████░░░░░░] 68 % (204 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -08 ✓ (206 fiches) | haj-01-09 : 13 sur 31
Données : plan-p5.js v1.6 | manifeste.js v1.120 | glossaire-p4.js v1.25 | haj-01-p7.js v1.3 | haj-01-p8.js v1.3
Quiz : A 2 511 | B 2 511 | C 2 511 | D 2 511 ; dernière réponse : B
Anomalies : dernier n° 2366 (n° 1717 annulé) ; prochain n° = 2367 ; alertes en attente : 8
Prochaine unité : 385 = haj-01-09-14 à -21
Textes attendus : aucun (lecture sur Shamela)
```
