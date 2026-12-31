# Vérification — unité 385 : les deux rakʿas, le mur, la Pierre, l'arrivée à La Mecque (haj-01-09-14 à -21)

**Source :** Mawāhib al-Jalīl, t. 3, p. 110–113 (Shamela 569, pages 1219–1222).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 41–42 (Shamela 21604, pages 591–592).
**Témoins :** al-Kharashī et al-ʿAdawī (91/681–683) ; al-Mawwāq (21611/1202–1205) ; ʿUlaysh (21614/791–793) ; at-Tawḍīḥ (14442/1057–1058, 1072–1074, 1078–1079, 1084).

**Fichiers :**
- `data/lecons/haj/haj-01-p9.js` v1.0 (nouveau) ;
- `data/lecons/haj/haj-01-p8.js` v1.4 (correction de la fiche haj-01-08-09) ;
- `data/manifeste.js` v1.121 (ajout de p9) ;
- `data/glossaire-p4.js` v1.26 (2 termes : le Maqām d'Ibrāhīm, le mur entre la porte et la Pierre) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite385\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Erreur corrigée dans une fiche déjà livrée
**haj-01-08-09 (unité 382)** : la parole du pèlerin y était citée d'après al-Mawwāq (21611/1194), où un « لَبَّيْكَ » manque. Al-Dardīr (592), al-Kharashī (682) et ʿUlaysh (792) donnent « لَبَّيْكَ اللَّهُمَّ لَبَّيْكَ لَبَّيْكَ لَا شَرِيكَ لَكَ لَبَّيْكَ… ». Texte arabe et traduction corrigés, alerte ajoutée. Le contrôle de l'unité 382 avait seulement vérifié que la citation existait, sans la comparer aux autres livres.

## Contrôles des 8 fiches
1. **Traçabilité** : les citations arabes ont été retrouvées dans les pages lues. Les corrections proposées sont présentées comme telles. Les phrases en français ont été relues, sans outil.
2. **14** : Khalīl laisse l'hésitation ; al-Dardīr et al-Ḥaṭṭāb retiennent l'obligation après des tours obligatoires. Pour les tours en plus, al-Dardīr ne tranche pas. Al-Dasūqī attribue ce choix à al-Ajhoūrī : signalé.
3. **15** : al-Ḥaṭṭāb défend l'ordre « les mécréants », puis « l'Unique ».
4. **17** : deux définitions du lieu (al-Dardīr ; al-Mouwaṭṭa'). Divergence signalée.
5. **21** : aucune affirmation sur l'accès actuel à la Kaʿba.
6. **Statuts juridiques** : `wajib` 1, `mandub` 7. Muʿtamad confirmé pour les 8 (14 : pour les tours obligatoires).

## Anomalies (4 nouvelles)
- 2367 (14) : al-ʿAdawī 91/681 « النَّقْصَ » ; lire « النَّقْضَ ». Résolue par le contexte. Le sens change.
- 2368 (16) : Mawāhib 569/1220 « الْحَجَرَ » ; lire « الْحِجْرَ ». Résolue par le contexte. Le sens change.
- 2369 (08-09, 09-19) : al-Mawwāq 21611/1194, un « لَبَّيْكَ » manque (21604/592). Résolue.
- 2370 (20) : al-Mawwāq 21611/1205 « الْقَصْرُ » ; lire « الْقَصْدُ ». Résolue par le contexte. Le sens change.

Citées aussi : 2328 à 2332. Dernier n° 2370 (n° 1717 annulé), soit 2 369 anomalies ; prochain n° = 2371. Non résolues : 65, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : haj-01-p8.js, haj-01-p9.js, glossaire-p4.js, manifeste.js : OK. `verif.js` (haj) : erreurs 0 ; 2 218 termes.
- `quizstat.js` (tout le cours) : A 2 517 | B 2 517 | C 2 517 | D 2 517. Unité 385 : 24 questions ; dernière réponse : B.
- Contrôle du site : 2 499 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (les 8 nouvelles et 08-09) : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 14 regardée à l'écran.

## Verdict
8 fiches `verifie`, 1 fiche corrigée. Partie haj-01-09 : 21 fiches sur 31.

## Suite
Prochaine unité : 386 = haj-01-09-22 à -29. Sources : Mawāhib 569/1222–1224 ; al-Dardīr 21604/592–593.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 385)
```
Livre du pèlerinage : [██████████████░░░░░░] 69 % (207 pages sur 301 ; plan : 70 %)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ (221 fiches) | haj-01-01 à -08 ✓ (206 fiches) | haj-01-09 : 21 sur 31
Données : plan-p5.js v1.6 | manifeste.js v1.121 | glossaire-p4.js v1.26 | haj-01-p8.js v1.4 | haj-01-p9.js v1.0
Quiz : A 2 517 | B 2 517 | C 2 517 | D 2 517 ; dernière réponse : B
Anomalies : dernier n° 2370 (n° 1717 annulé) ; prochain n° = 2371 ; alertes en attente : 8
Prochaine unité : 386 = haj-01-09-22 à -29
Textes attendus : aucun (lecture sur Shamela)
```
