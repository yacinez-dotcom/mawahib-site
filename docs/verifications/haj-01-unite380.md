# Vérification — unité 380 : être présent à ʿArafa (haj-01-07-01 à -07, et synthèse)

**Source :** Mawāhib al-Jalīl, t. 3, p. 91–101 (Shamela 569, pages 1200–1210).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 36–38 (Shamela 21604, pages 586–588).
**Témoins :** al-Kharashī et al-ʿAdawī (91/674–676) ; al-Mawwāq (21611/1182–1188) ; ʿUlaysh (21614/776–780) ; at-Tawḍīḥ (14442/1097–1100, 1102).

**Fichiers :**
- `data/lecons/haj/haj-01-p7.js` v1.3 ;
- `data/glossaire-p4.js` v1.22 (2 termes : la nuit de la fête, la vallée de ʿOurana) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite380\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 8 fiches et de la synthèse
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Celles de la synthèse viennent du matn du plan. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **01** : pour Mālik, le pilier commence au coucher du soleil ; la majorité commence à midi. Les deux sont donnés.
3. **01b** : Khalīl ne parle pas de bête ; al-Dardīr et ʿUlaysh la demandent.
4. **03** : l'erreur découverte avant d'aller à ʿArafa n'est pas jugée de la même façon (Sanad et al-Dasūqī : cela ne suffit pas ; ʿUlaysh : cela suffit). Signalé en divergence, ainsi que la bête mentionnée par al-ʿAdawī seul.
5. **04** : la règle vise celui qui passe, pas celui qui s'arrête (al-Kharashī, al-Dasūqī).
6. **07** : muʿtamad contre la lettre de Khalīl (al-Dardīr, « الَّذِي بِهِ الْفَتْوَى »).
7. **Statuts juridiques** : `fard` 3, `wajib` 4, `makruh` 1. Muʿtamad confirmé pour les 8.
8. **Lieux actuels** : aucune fiche ne décrit les bornes ou la mosquée d'aujourd'hui ; c'est dit dans les alertes de 05 et 06.

**Corrigé avant livraison :** scène de la fiche 03, qui tombait dans le cas discuté (erreur découverte avant ʿArafa) ; avis de ʿAbd al-Ḥamīd (« en marchant » n'est pas dans le texte) ; « aucun désaccord » sur la prière oubliée, trop fort.

## Anomalies (11 nouvelles)
- 2340 (01) : Mawāhib 569/1202 « وَعُرَنَةُ كُلُّ سَهْلٍ » ; lire « وَعَرَفَةُ » (même page). Résolue. Le sens s'inverse.
- 2341 (01) : Mawāhib 569/1202 « الْوَقُورِ » ; lire « الْوُقُوفِ ». Résolue par le contexte. Le sens change.
- 2342 (01) : Mawāhib 569/1203 « سَنَةَ الْغُلُوِّ » ; lire « سَنَةَ الْعَلَوِيِّ » (14442/1097). Résolue. Le sens change.
- 2343 (01) : ʿUlaysh 21614/776 « بَطْنِ عَرَفَةَ » ; lire « عُرَنَةَ ». Résolue par le contexte. Le sens s'inverse.
- 2344 (01b) : Mawāhib 569/1203 « إلَّا لِجَاهِلٍ » ; lire « لَا الْجَاهِلُ » (569/1205). Résolue. Le sens change.
- 2345 (03) : al-Mawwāq 21611/1184 « عِلْمِهِمْ » ; lire « عَمَلِهِمْ » (569/1205). Résolue. Le sens change.
- 2346 (03) : at-Tawḍīḥ 14442/1102 « فلا يلزمه » ; lire « فَيَلْزَمُهُ » (91/675). Résolue. Le sens s'inverse.
- 2347 (05) : at-Tawḍīḥ 14442/1098 « وبطن عرفة » ; lire « عُرَنَةَ » (569/1206). Résolue. Le sens change.
- 2348 (06) : al-Dardīr 21604/588 « الْقَلْبِيُّ » ; lire « الْقِبْلِيُّ » (91/676). Résolue. Le sens change.
- 2349 (07) : ʿUlaysh 21614/779 range al-Qarāfī parmi ceux qui font passer ʿArafa ; il écrit le contraire (569/1208). Résolue : attribution non reprise.
- 2350 (07) : al-Mawwāq 21611/1187–1188, propos d'Ibn al-Mawwāz coupé (569/1207). Résolue. Le sens change.

Citées aussi : 2309 à 2313. Dernier n° 2350 (n° 1717 annulé), soit 2 349 anomalies ; prochain n° = 2351. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p7.js, glossaire-p4.js : OK. `verif.js` (haj) : erreurs 0 ; 2 211 termes.
- `quizstat.js` (tout le cours) : A 2 485 | B 2 485 | C 2 485 | D 2 485. Unité 380 : 32 questions ; dernière réponse : B.
- Contrôle du site : 2 459 fiches chargées, erreurs 0, anomalies 0 ; rendu des 9 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 07 regardée à l'écran.

## Verdict
8 fiches et 1 synthèse `verifie`. Partie haj-01-07 complète.

## Suite
Prochaine unité : 381 = haj-01-08, premières fiches (le bain, les vêtements, la prière et la parole « Me voici »). Sources : Mawāhib à partir de 569/1210 ; al-Dardīr à partir de 21604/588.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 380)
```
Livre du pèlerinage : [█████████████░░░░░░░] 65 % (195 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -07 ✓ (187 fiches) | haj-01-08 et -09 : plan ✓
Données : plan-p5.js v1.6 | manifeste.js v1.119 | glossaire-p4.js v1.22 | haj-01-p6.js v1.3 | haj-01-p7.js v1.3
Quiz : A 2 485 | B 2 485 | C 2 485 | D 2 485 ; dernière réponse : B
Anomalies : dernier n° 2350 (n° 1717 annulé) ; prochain n° = 2351 ; alertes en attente : 8
Prochaine unité : 381 = premières fiches de haj-01-08
Textes attendus : aucun (lecture sur Shamela)
```
