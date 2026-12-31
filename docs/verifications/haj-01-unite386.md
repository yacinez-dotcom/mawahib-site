# Vérification — unité 386 : entrer, sortir, prier après les tours, presser le pas (haj-01-09-22 à -29)

**Source :** Mawāhib al-Jalīl, t. 3, p. 113–115 (Shamela 569, pages 1222–1224).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 42–43 (Shamela 21604, pages 592–593).
**Témoins :** al-Kharashī et al-ʿAdawī (91/683–684) ; al-Mawwāq (21611/1206–1208) ; ʿUlaysh (21614/793–794) ; at-Tawḍīḥ (14442/1057, 1072–1074, 1081–1082).

**Fichiers :**
- `data/lecons/haj/haj-01-p9.js` v1.1 ;
- `data/glossaire-p4.js` v1.27 (3 termes : Kadā', Koudā, les tours d'adieu) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite386\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **22** : pour celui qui vient de Médine (al-Dardīr) ou pour tous (al-Fākihānī, « الْمَشْهُورُ »). Divergence signalée, avec la remarque d'al-Dasūqī sur la foule.
3. **24, 26, 29** : sans commentaire d'al-Ḥaṭṭāb ; signalé dans chaque fiche.
4. **25** : après le maghrib (Khalīl, al-Dasūqī) ou juste avant (Ibn Rouchd). Les deux avis sont donnés.
5. **29** : al-Dardīr dit « non recommandé » ; al-Kharashī et ʿUlaysh disent « déconseillé ». Le statut `makruh` suit ces derniers ; la fiche le dit.
6. **Lieux** : les fiches 22 et 23 précisent que les textes décrivent la ville et la mosquée d'autrefois.
7. **Statuts juridiques** : `mandub` 7, `makruh` 1. Muʿtamad confirmé pour les 8.

**Corrigé avant livraison :** un détail sur la famille d'Ibrāhīm, absent des pages lues (22) ; une citation qui réunissait deux morceaux séparés du texte d'al-Dardīr (24) ; une attribution à al-Moudawwana qui n'était pas dans le texte (25).

## Anomalies (3 nouvelles)
- 2371 (25) : Mawāhib 569/1223 « الْعَائِدِ » ; lire « الْعَامِدِ ». Résolue par le contexte. Le sens change.
- 2372 (26) : al-Dardīr 21604/593 « أَوْ أَعَادَهُمَا » ; peut-être « وَأَعَادَهُمَا ». **Non résolue** : aucun témoin ; signalée dans la fiche. Sans effet sur la règle.
- 2373 (28) : al-Kharashī 91/684 « إضَافَةَ الْوَقْتِ » ; lire « أَضَاقَ بِهِ الْوَقْتُ » ou une forme proche. Sens résolu par le contexte, lettre exacte incertaine. Le sens change.

Citées aussi : 2333 à 2337. Dernier n° 2373 (n° 1717 annulé), soit 2 372 anomalies ; prochain n° = 2374. Non résolues : 66, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p9.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 221 termes.
- `quizstat.js` (tout le cours) : A 2 523 | B 2 523 | C 2 523 | D 2 523. Unité 386 : 24 questions ; dernière réponse : B.
- Contrôle du site : 2 507 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 25 regardée à l'écran.

## Verdict
8 fiches `verifie`. Partie haj-01-09 : 29 fiches sur 31.

## Suite
Prochaine unité : 387 = haj-01-09-30 et -31 (l'eau de Zamzam, les ablutions pour les trajets), synthèse et contrôle de la partie, puis plan de la suite à partir de « وَخُطْبَةٌ بَعْدَ ظُهْرِ السَّابِعِ » (569/1226).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 386)
```
Livre du pèlerinage : [██████████████░░░░░░] 69 % (209 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -08 ✓ (206 fiches) | haj-01-09 : 29 sur 31
Données : plan-p5.js v1.6 | manifeste.js v1.121 | glossaire-p4.js v1.27 | haj-01-p8.js v1.4 | haj-01-p9.js v1.1
Quiz : A 2 523 | B 2 523 | C 2 523 | D 2 523 ; dernière réponse : B
Anomalies : dernier n° 2373 (n° 1717 annulé) ; prochain n° = 2374 ; alertes en attente : 8
Prochaine unité : 387 = fin de haj-01-09, synthèse, plan de la suite
Textes attendus : aucun (lecture sur Shamela)
```
