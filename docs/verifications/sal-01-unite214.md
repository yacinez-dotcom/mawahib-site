# Rapport de vérification — unité 214 (2026-12-24) : la prière au plus fort du combat

**Unité :** fiches sal-01-17-08b, -08c, -09, -09b, -10, -10b, -11, à la suite dans `sal-01-p43.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 187–188 (Shamela 569, pages 737–738) : lemmes 09, 10 et 11 ; 08b, 08c, 09b et 10b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 393–394 (Shamela 21604, pages 392–393).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/449–450) ;
- al-Mawwāq (21611/712–713) ;
- ʿUlaysh (21614/444–446) ;
- al-Dhakhīra (1717/822–824).

**Fichiers :**
- `data/lecons/sal/sal-01-p43.js` v43.4 (≈ 179 Ko), figé après cette unité ;
- `data/glossaire-p3.js` v2.23, avec 4 termes (ضَرُورَة, رَكْض, تَحْذِير, مُلَطَّخ) ;
- inchangés : plan-p3.js v1.0, manifeste.js v1.80, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite214\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Aucune anomalie nouvelle dans les passages utilisés.

## Contrôles
1. **Traçabilité** : 44 fragments arabes contrôlés par empreintes, livre par livre : 44 sur 44.
2. **Attributions** : chaque citation se trouve dans le livre auquel la fiche l'attribue. Trois corrections à la relecture :
   - 09b : un numéro de verset, absent des pages lues, retiré ;
   - 10 : la concordance ne prête plus à al-Ḥaṭṭāb que ce qu'il dit ici, un renvoi au chapitre de la qibla ;
   - 11 : al-Kharashī parle d'après la lettre du texte de Khalīl ; c'est maintenant écrit.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. En 11, le mot figure chez al-Dasūqī et ʿUlaysh : le besoin est exigé, contre la lettre du texte de Khalīl.
   - **Mashhūr** : 09, continuer la prière commencée (al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 08b et 09.
   - **Hukm** : `mandub` pour 08b ; `wajib` pour 08c et 09 ; `mubah` pour 09b, 10, 10b et 11.
4. **Point notable** : 09, al-Ḥaṭṭāb limite les mots de Khalīl au cas où l'on ne peut pas former deux groupes ; al-Dasūqī et ʿUlaysh distinguent les deux mêmes cas.
5. **Cohérence** : les fiches renvoient à celles du chapitre de la qibla (sal-01-05-01a, -14b, -15) et à sal-01-09-42 (parler pour sauver quelqu'un).
6. **Langue** : titres, titres arabes et matn repris du plan par script (7 sur 7) ; termes identiques au glossaire (0 écart).
7. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies
Aucune nouvelle. Total : 1 302 ; prochain n° = 1303. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p43.js, glossaire-p3.js : OK.
- `verif.js` : p43 (35 fiches, synthèse comprise), 1 827 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 486 | B 1 486 | C 1 486 | D 1 486.
  - Unité 214 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 213 était D) ; aucune position répétée ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 442 fiches de règles, erreurs 0, anomalies 0 ; rendu des 21 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`. Les renvois des fiches 01b à 08b et 08c sont maintenant actifs ; reste à écrire la fiche 13.

## Suite
Prochaine unité : 215 = sal-01-17-12, -12b, -12c, -12d, -12e, -13 et la synthèse sal-01-17-syn (fin du faṣl), avec l'audit de fin de faṣl. Sources : Mawāhib t. 2, p. 188–189 (Shamela 569/738–739) ; al-Dardīr / al-Dasūqī t. 1, p. 394–396 (Shamela 21604/393–395) ; al-Kharashī 91/450–451 ; al-Mawwāq 21611/713–715 ; ʿUlaysh 21614/446–447 ; al-Dhakhīra 1717/819–825. Dans une nouvelle partie `sal-01-p44.js`, à déclarer au manifeste.
Point à surveiller en 12b et 12c : la fiche sal-01-05-15b fait refaire la prière à celui qui a eu peur à tort d'une bête ou d'un voleur, mais pas au combattant.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 214)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -16 ✓ | sal-01-17 : 01 à 11 ✓ (21 fiches sur 27)
Données : plan-p3.js v1.0 | manifeste.js v1.80 | glossaire-p3.js v2.23 | sal-01-p43.js v43.4 (≈ 179 Ko, figé)
Quiz : A 1 486 | B 1 486 | C 1 486 | D 1 486 ; dernière réponse : A
Anomalies : 1 302 ; prochain n° = 1303 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 215 = sal-01-17-12 à -13 et synthèse du faṣl, Mawāhib t. 2, p. 188–189 ; al-Dardīr t. 1, p. 394–396
Textes attendus : aucun (lecture sur Shamela)
```
