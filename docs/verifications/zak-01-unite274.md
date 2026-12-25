# Rapport de vérification — unité 274 (2026-12-25) : l'argent hérité ou légué, les dettes, le poids et la valeur, les bijoux

**Unité :** fiches zak-01-03-13, -14, -15, -15b, -15c, -16, -17, -18 (8 fiches), dans une nouvelle partie, `zak-01-p5.js`. Suite du faṣl zak-01-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 297–300 (Shamela 569, pages 847–850). Les segments 15b et 15c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 458–460 (Shamela 21604, pages 457–459).
**Témoins :** al-Kharashī et al-ʿAdawī (91/535–536) ; al-Mawwāq (21611/864, 869–873) ; ʿUlaysh (21614/566–568) ; at-Tawḍīḥ (14442/723) ; Ibn ʿArafa (16968/408–409).

**Fichiers :**
- `data/lecons/zak/zak-01-p5.js` v1.0 (nouveau) ;
- `data/manifeste.js` v1.94 (ajout de `zak-01-p5.js`) ;
- `data/glossaire-p3.js` v2.70 (5 termes : مَدِين, صِيَاغَة, سِكَّة, حُلِيّ, تِبْر) ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite274\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 46 fragments arabes cherchés par empreintes dans les pages lues : 43 trouvés ; 2 vérifiés par lecture (« فَإِنْ عَتَقَ اسْتَقْبَلَ… », à cheval sur les pages 569/848–849 ; « وَتَجِبُ فِي وَجْهٍ بِاتِّفَاقٍ… », collé au « ص » suivant) ; 1 est une lecture proposée (« يُدِيرُ », n° 1626). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 13 : « commentateurs unanimes » était excessif ; formule limitée à ceux qui le disent.
   - 15b : « un champ » retiré des biens mis en face de la dette (absent des passages lus).
   - 15c : l'exemple d'Ibn al-Qāsim est un vase acheté, sans mention du commerce.
   - 18 : statut « rājiḥ » retiré (les textes disent « muʿtamad ») ; remarque d'al-Ḥaṭṭāb (p. 300) ajoutée.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; il est contraire à la lettre de Khalīl en 13 et en 18, et la règle pratique suit le muʿtamad.
   - **Mashhūr** : 13 (ash-Shāmil, cité par al-Ḥaṭṭāb).
   - **Hukm** : `wajib` 4 (13, 15c, 17, 18) ; `mubah` 4 (14, 15, 15b, 16 : rien n'est dû).
4. **Divergences notables** :
   - 13 : réception ou partage entre héritiers ;
   - 14 : troupeau légué à des personnes nommées ; l'avis d'Ibn al-Qāsim est rapporté de deux façons ;
   - 16 : une transmission de Mālik soumet tous les bijoux à la zakât ;
   - 18 : bijou cassé, sans intention : al-Kharashī contre al-Dardīr et ʿUlaysh.
5. **Calculs** relus : 40 au quarantième : 1 ; 30 : 0,75 ; 26 − 15 = 11 ; 25 − 20 = 5 ; 24 : 0,6.

## Anomalies n° 1625 et 1626

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1625 | 13 | ʿUlaysh (21614/567) : « فَلْيَتْرُكْ ذَلِكَ لِحَوْلٍ ». | **Corrigé** d'après al-Dasūqī (21604/458), même citation : « فَلْيُزَكِّ ». |
| 1626 | 15 | Al-Kharashī (91/535) : « يُرِيدُ لِلتِّجَارَةِ » ; al-Mawwāq (21611/871) : « يُدَبَّرُ ». | **Précisé** : « يُدِيرُ », lecture proposée, appuyée par al-Mawwāq (21611/864). |

Total : 1 626 ; prochain n° = 1627. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p5.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : 2 024 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 883 | B 1 883 | C 1 883 | D 1 883. Unité 274 : 32 questions, 8 par position ; première réponse : D ; dernière : B ; aucune position répétée.
- Contrôle du site : 1 825 fiches, erreurs 0, anomalies 0 ; rendu des 133 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 15b relue à l'écran. La nouvelle partie est bien chargée par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 275 = zak-01-03-18b, -19, -20, -20b, -21, -22, -22b, -23 (les bijoux ; Mawāhib t. 2, p. 299–301 ; Shamela 569/849–851).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 274)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 24 fiches sur 53
Données : plan-p3.js v1.11 | manifeste.js v1.94 | glossaire-p3.js v2.70 | zak-01-p1.js v1.3, -p2.js v1.4, -p3.js v1.4, -p4.js v1.3 (figés) | zak-01-p5.js v1.0
Quiz : A 1 883 | B 1 883 | C 1 883 | D 1 883 ; dernière réponse : B
Anomalies : 1 626 ; prochain n° = 1627 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 275 = zak-01-03-18b à -23 (les bijoux), Mawāhib t. 2, p. 299–301
Textes attendus : aucun (lecture sur Shamela)
```
