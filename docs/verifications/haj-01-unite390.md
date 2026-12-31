# Vérification — unité 390 : fin de ʿArafa, synthèse de haj-01-10, et début de la nuit à Mouzdalifa

**Source :** Mawāhib al-Jalīl, t. 3, p. 119–125 (Shamela 569, pages 1228–1234).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 44 (Shamela 21604, page 594).
**Témoins :** al-Kharashī et al-ʿAdawī (91/686–687) ; al-Mawwāq (21611/1212–1214) ; ʿUlaysh (21614/797–799) ; at-Tawḍīḥ (14442/1093, 1096–1097, 1102–1104).

**Fichiers :** `data/lecons/haj/haj-01-p9.js` v1.4 (≈ 166 Ko, figé) ; `data/lecons/haj/haj-01-p10.js` v1.0 (nouveau, ≈ 23 Ko) ; `data/manifeste.js` v1.122. Inchangés : le code, le plan, le glossaire (aucun nouveau terme).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite390\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été retrouvées par outil dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **10-09** : sans « ص ». Al-Moudawwana parle du besoin du grand lavage après un rêve ; le cas de la femme qui a ses règles renvoie à haj-01-08-03b.
3. **10-10** : la règle parle d'animaux ; rien n'est dit des cars.
4. **11-01** : sunna, contre la lettre de Khalīl (al-Dardīr, al-Ḥaṭṭāb).
5. **11-02** : trois statuts dans les textes (recommandé, sunna, sunna appuyée avec une bête) : divergence citée ; `hukm` suit al-Dardīr.
6. **11-03** : obligatoire. Alerte : les textes ne traitent pas du passager d'un car que l'on refuse d'arrêter.
7. **11-04** : al-Dasūqī prête à al-Ḥaṭṭāb l'idée que les habitants ne réunissent pas ; Mawāhib 569/1229 la donne comme apparence, puis la corrige. Divergence citée. Les pages 1230 à 1233 (retour de Minā, séjour à La Mecque) ont été lues ; elles ne sont pas développées, et la fiche le dit.
8. **Statuts juridiques** : `mandub` 4, `sunna` 2, `wajib` 1. Muʿtamad confirmé pour les sept.

## Anomalies (2 nouvelles)
- 2414 (11-04) : Mawāhib 569/1229–1230, même avis cité avec « يُتِمُّونَ » puis « يَقْصُرُونَ ». **Non résolue**, sans effet sur la fiche.
- 2415 (11-01) : at-Tawḍīḥ 14442/1103 « حط رجله » ; lire « رَحْلَهُ », d'après le contexte. Résolue. Le sens change.

Citées aussi : 2378, 2379. Dernier n° 2415 (n° 1717 annulé), soit 2 414 anomalies ; prochain n° = 2416. Non résolues : 67, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 225 termes.
- `quizstat.js` (tout le cours) : A 2 540 | B 2 540 | C 2 540 | D 2 540. Unité 390 : 28 questions, 7 par position ; dernière réponse : C.
- Contrôle du site : 2 524 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches et 1 synthèse `verifie`. Partie haj-01-10 complète (11 fiches).

## Suite
Prochaine unité : 391 = haj-01-11-05 à -12 et synthèse. Sources : Mawāhib 569/1234 et suivantes ; al-Dardīr / al-Dasūqī 21604/594–595 ; al-Kharashī 91/687. À noter : 91/687 « يَرْتَحِلُ قَبْلَ الْوُضُوءِ », sans doute « الضَّوْءِ » (11-08), à contrôler.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 390)
```
Livre du pèlerinage : [███████████████░░░░░] 73 % (219 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -10 ✓ (248 fiches) | haj-01-11 : 4 sur 12 | haj-01-12 à -14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.122 | glossaire-p4.js v1.28 | haj-01-p9.js v1.4 | haj-01-p10.js v1.0
Quiz : A 2 540 | B 2 540 | C 2 540 | D 2 540 ; dernière réponse : C
Anomalies : dernier n° 2415 (n° 1717 annulé) ; prochain n° = 2416 ; alertes en attente : 8
Prochaine unité : 391 = haj-01-11-05 à -12 et synthèse
Textes attendus : aucun (lecture sur Shamela)
```
