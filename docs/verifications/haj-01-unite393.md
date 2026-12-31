# Vérification — unité 393 : haj-01-12-09 à -16, la bête perdue, les cheveux, le grand tour et la grande sortie

**Source :** Mawāhib al-Jalīl, t. 3, p. 127–130 (Shamela 569, pages 1236–1239).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 46–47 (Shamela 21604, pages 596–597).
**Témoins :** al-Kharashī et al-ʿAdawī (91/688–689) ; al-Mawwāq (21611/1218–1221) ; ʿUlaysh (21614/802–804) ; at-Tawḍīḥ (14442/1107–1111).

**Fichiers :** `data/lecons/haj/haj-01-p10.js` v1.3 (≈ 153 Ko). Inchangés : le code, le plan, le manifeste, le glossaire (aucun nouveau terme).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite393\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées par outil dans les pages lues ; « وَإِلَّا لَمْ يَحِلَّ إلَّا بِسَعْيِهِ » (15), à cheval sur 21604/596 et 597, a été vue à l'œil. Les phrases en français ont été relues, sans outil.
2. **10** : `hukm` `wajib` (se raser ou raccourcir) ; l'ordre après la bête est recommandé, et la fiche le dit. L'alerte sur la lame neuve est une précaution de rédaction, non tirée des textes.
3. **11** : trois cas distincts : règle générale, ʿoumra suivie du pèlerinage, cheveux collés, tressés ou noués.
4. **12** : « سُنَّةُ الْمَرْأَةِ » veut dire « sa manière » (al-Dardīr, al-Kharashī) ; obligatoire ; se raser : interdit (al-Dasūqī, al-Kharashī), déconseillé (al-Balansī) : divergence citée.
5. **14** : `mandub` porte sur le moment ; la règle dit que le grand tour est un pilier.
6. **15** : les quatre conditions viennent d'al-Dardīr et d'al-Dasūqī.
7. **16** : `haram` déduit de la condition « إنْ حَلَقَ » et de la bête due. Les textes ne disent pas si chacun des deux époux doit une bête ; la fiche ne le tranche pas. Le cas plus grave (avant le grand tour) est renvoyé aux interdits.
8. **11, 16** : sans « ص » : l'alerte le dit.
9. **Statuts juridiques** : `wajib` 2, `mandub` 3, `mubah` 2, `haram` 1. Muʿtamad confirmé pour les huit.

## Anomalies (3 nouvelles)
- 2421 (11) : Mawāhib 569/1236 « أَنْ يَحْلِقَ وَيُقَصِّرَ » ; le contexte (Ibn Rouchd, Ibn ʿArafa) donne la préférence au raccourcissement. Résolue. Le sens change.
- 2422 (12) : ʿUlaysh 21614/803 « مِثْلَهُ » ; lire « مُثْلَةٌ » (569/1238, 21604/596). Résolue. Le sens change.
- 2423 (14) : al-Mawwāq 21611/1221 « لِجَوَازِ الْإِفَاضَةِ » ; lire « لِطَوَافِ الْإِفَاضَةِ », d'après le contexte. Résolue. Le sens change.

Citées aussi : 2386 à 2389. Dernier n° 2423 (n° 1717 annulé), soit 2 422 anomalies ; prochain n° = 2424. Non résolues : 67, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 226 termes.
- `quizstat.js` (tout le cours) : A 2 560 | B 2 560 | C 2 560 | D 2 560. Unité 393 : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 548 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 394 = haj-01-12-17 à -24 (les retards qui coûtent une bête, le malade qui se fait remplacer), dans un nouveau fichier `haj-01-p11.js`. Sources : Mawāhib 569/1239–1240 ; al-Dardīr / al-Dasūqī 21604/597–598 ; al-Kharashī 91/689–691 ; ʿUlaysh 21614/804–806.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 393)
```
Livre du pèlerinage : [███████████████░░░░░] 74 % (224 pages sur 301) ; plan : 78 % (234 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -11 ✓ (260 fiches) | haj-01-12 : 16 sur 27 | haj-01-13 et -14 : plan ✓
Données : plan-p5.js v1.7 | manifeste.js v1.122 | glossaire-p4.js v1.29 | haj-01-p10.js v1.3
Quiz : A 2 560 | B 2 560 | C 2 560 | D 2 560 ; dernière réponse : C
Anomalies : dernier n° 2423 (n° 1717 annulé) ; prochain n° = 2424 ; alertes en attente : 8
Prochaine unité : 394 = haj-01-12-17 à -24
Textes attendus : aucun (lecture sur Shamela)
```
