# Rapport de vérification — unité 368 (2026-12-31) : revenir au lieu d'entrée que l'on a passé ; fin de haj-01-04

**Unité :** fiches haj-01-04-26 à -30 (5 fiches), synthèse haj-01-04-syn (10 questions), audit de la partie.
**Source :** Mawāhib al-Jalīl, t. 3, p. 42–44 (Shamela 569, pages 1151–1153).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 25–26 (Shamela 21604, pages 575–576).
**Témoins :** al-Kharashī et al-ʿAdawī (91/659–660) ; al-Mawwāq (21611/1139–1142) ; ʿUlaysh (21614/755) ; at-Tawḍīḥ (14442/1027–1029).

**Fichiers :**
- `data/lecons/haj/haj-01-p5.js` v1.0 (nouveau) ;
- `data/manifeste.js` v1.117 (ajout de ce fichier) ;
- `data/glossaire-p4.js` v1.14 (2 termes : manquer le pèlerinage, le rendre invalide) ;
- inchangés : le code, le plan, `haj-01-p4.js` (figé).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite368\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 5 fiches et de la synthèse
1. **Traçabilité** : 24 citations des cinq fiches retrouvées dans les pages lues. Celles de la synthèse viennent du matn du plan ou de fiches déjà contrôlées. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **Statuts** : mashhūr pour 29 (la bête reste due) et 30 (elle tombe si le pèlerinage est manqué). Muʿtamad confirmé pour les cinq.
3. **26** : la règle suit al-Dardīr et al-Ḥaṭṭāb : revenir même après être entré à La Mecque ; Khalīl écrit seulement « même s'il s'en approche ».
4. **27** : al-Ḥaṭṭāb préfère le Mukhtaṣar aux Manāsik de Khalīl, qui demandaient une bête à celui qui savait. La fiche dit que passer exprès reste une faute.
5. **30** : ce que doit encore celui qui a manqué ʿArafa ou rendu son pèlerinage invalide est renvoyé à la suite du livre.
6. **Statuts juridiques** : `wajib` 4, `mubah` 1 (27).

## Audit de la partie haj-01-04
- **Plan et fiches** : 33 segments, 33 fiches, toutes `verifie` ; titres et matn identiques au plan, termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Anomalies** : n° 2115 à 2128 (plan) et 2155 à 2201, toutes citées dans leur fiche.
- **Statuts** : `wajib` 13, `mandub` 10, `mubah` 6, `makruh` 2, `fard` 1, `haram` 1. **Mashhūr** : 02, 03, 05, 08, 10, 25b, 29, 30.
- **Muʿtamad** : confirmé pour 32, dont certains corrigent la lettre de Khalīl (01, 06b, 12, 16, 25b) ; non départagé pour 1 (10b).
- **Quiz** : 109 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

**Limite :** l'audit contrôle la cohérence entre les fichiers. Il ne refait pas la recherche des citations des unités 364 à 367.

## Anomalies (7 nouvelles)
- 2195 (26) : Mawāhib 569/1152 « لَا يُؤْمَرُ بِالرُّجُوعِ » ; négation en trop (al-Dardīr, ʿUlaysh). Résolue. Le sens s'inverse.
- 2196 (26) : al-Mawwāq 21611/1139 « أَوْ لَمْ يُحْرِمْ مِنْهُ فَلْيُرَاجِعْ » ; lire « وَلَمْ يُحْرِمْ مِنْهُ فَلْيَرْجِعْ » (569/1151). Résolue. Le sens change.
- 2197 (27) : Mawāhib 569/1152 « لَمْ يَحِلَّ بِنُسُكٍ » ; lire sans doute « لَمْ يُخِلَّ ». Résolue par le contexte. Le sens change.
- 2198 (27) : Mawāhib 569/1152, une proposition écrite deux fois. Résolue par le contexte.
- 2199 (27) : al-Mawwāq 21611/1140, Ibn al-Jallāb pour Ibn al-Ḥājib (569/1152 ; 14442/1027). Résolue.
- 2200 (30) : Mawāhib 569/1153 « إلَّا بِالْإِفْسَادِ » ; « إلَّا » en trop (21611/1141 ; al-Dardīr). Résolue. Le sens s'inverse.
- 2201 (30) : al-ʿAdawī 91/660 « لَمْ يُفْتِهِ » ; lire « لَمْ يَفُتْهُ » (21604/576). Résolue. Le sens change.

Citée aussi : 2128 (27). D'autres fautes de copie mineures, vues chez les témoins et sans effet sur les règles, n'ont pas été numérotées. Dernier n° 2201 (n° 1717 annulé), soit 2 200 anomalies ; prochain n° = 2202. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p5.js, glossaire-p4.js, manifeste.js : OK. `verif.js` (haj) : erreurs 0 ; 2 193 termes, aucun doublon.
- `quizstat.js` (tout le cours) : A 2 423 | B 2 423 | C 2 423 | D 2 424. Unité 368 : 25 questions ; dernière réponse : C.
- Contrôle du site : 2 386 fiches chargées, erreurs 0, anomalies 0 ; rendu des 34 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 30 et synthèse regardées à l'écran.

## Verdict
5 fiches et 1 synthèse `verifie`. Partie haj-01-04 complète.

## Suite
Prochaine unité : 369 = premières fiches de haj-01-05 (l'intention), dans `haj-01-p5.js`. Sources : Mawāhib t. 3, à partir de la p. 44 (569/1153) ; al-Dardīr t. 2, à partir de la p. 26 (21604/576) ; al-Kharashī à partir de 91/660 ; al-Mawwāq à partir de 21611/1142 ; ʿUlaysh à partir de 21614/755.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 368)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -04 ✓ (114 fiches) | haj-01-05 et -06 : plan ✓
Données : plan-p5.js v1.4 | manifeste.js v1.117 | glossaire-p4.js v1.14 | haj-01-p5.js v1.0
Quiz : A 2 423 | B 2 423 | C 2 423 | D 2 424 ; dernière réponse : C
Anomalies : dernier n° 2201 (n° 1717 annulé) ; prochain n° = 2202 ; alertes en attente : 8
Prochaine unité : 369 = premières fiches de haj-01-05
Textes attendus : aucun (lecture sur Shamela)
```
