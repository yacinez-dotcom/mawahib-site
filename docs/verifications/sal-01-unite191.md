# Rapport de vérification — unité 191 (2026-12-23) : sal-01-15-26 à -28b (la reprise de l'imam voyageur et de son suiveur, son temps, raccourcir contre son intention, prier en entier contre son intention)

**Unité :** fiches sal-01-15-26, -26b, -27, -27b, -28 et -28b, à la suite dans `sal-01-p38.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 151–152 (Shamela 569, pages 701–702) : lemmes 26, 27 et 28 ; 26b, 27b et 28b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 365–366 (Shamela 21604, pages 364–365).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/418–419) ;
- al-Mawwāq (21611/660–662) ;
- Mukhtaṣar seul (11355/56).

**Fichiers :**
- `data/lecons/sal/sal-01-p38.js` v38.3 (≈ 161 Ko, partie close) ;
- inchangés : glossaire-p3.js v2.02 (aucun terme nouveau), plan-p2.js v1.18, manifeste.js v1.74, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite191\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1231 à 1233), précisées.

## Contrôles
1. **Traçabilité** : 67 fragments arabes, tous trouvés dans les pages citées (contrôle par empreintes).
2. **Attributions** :
   - 26 : Mālik, Ibn al-Qāsim et Saḥnūn, par al-Dasūqī ; l'annotateur, par al-ʿAdawī.
   - 26b : Abū Muḥammad, al-Ibyānī et Ibn Yūnus, par al-Dasūqī et al-Kharashī ; Saḥnūn, par al-Mawwāq.
   - 27 : Mālik, par Ibn al-Qāsim (la Mudawwana, par al-Mawwāq) ; Ibn Farḥūn, par al-Ḥaṭṭāb.
   - 27b : Ibn al-Ḥājib, par al-Mawwāq.
   - 28 : Ibn Rushd, par al-Mawwāq.
   - 28b : la Mudawwana, Muḥammad et Saḥnūn, par al-Mawwāq ; Bn, par al-Dasūqī.
3. **Statuts** :
   - **mashhūr** : 28 (Ibn Rushd : « فِي الْمَشْهُورِ مِنْ الْأَقْوَالِ »).
   - **rājiḥ** : 26 (Khalīl : « الْأَصَحُّ » ; al-ʿAdawī : « وَهُوَ الرَّاجِحُ ») ; 26b (Ibn Yūnus : « وَالْأَوَّلُ أَصْوَبُ »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 26 (nullité pour le voyageur entré pour deux rakʿa derrière un imam qui voulait en prier quatre).
   - **Hukm** : `mandub` en 26, 26b et 28b ; `haram`, nature `mubtil`, en 27 et 28 (convention des fiches précédentes sur la nullité) ; `wajib` en 27b (compléter). Alerte « Qualification » dans les six fiches.
4. **Divergences notables** :
   - 26 : al-Ḥaṭṭāb et al-Ujhūrī contre l'annotateur cité par al-ʿAdawī.
   - 26b : la préférence d'Ibn Yūnus, qu'al-Mawwāq dit n'avoir pas trouvée.
   - 27 et 28b : l'ignorant traité différemment dans les deux cas, avec la raison donnée par al-Kharashī.
5. **Langue** : titres, titres arabes et matn repris du plan v1.18 par script (6 sur 6).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Les fiches 27, 27b, 28 et 28b se répondent ; les erreurs fréquentes signalent les confusions possibles.

## Anomalies n° 1231 à 1233

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1231 | 26 | Al-Mawwāq (21611/661) : « إنْ رَجَعَ فِي الْوَقْتِ إلَى نِيَّتِهِ أَعَادَ أَرْبَعًا » : le sens demande « chez lui ». | **Précisé** d'après la règle de la fiche 24 ; passage non exploité ; alerte. |
| 1232 | 26b | Al-Mawwāq (21611/661) attribue à « مُحَمَّدٌ » l'avis qu'al-Kharashī et al-Dasūqī donnent à « أَبُو مُحَمَّدٍ ». | **Précisé** : la fiche suit ces deux témoins ; alerte. |
| 1233 | 28 | Al-Dasūqī (21604/365) cite al-Mawwāq « عَنْ ابْنِ بَشِيرٍ » ; al-Mawwāq (21611/661) porte « ابْنُ رُشْدٍ ». | **Précisé** : la fiche suit al-Mawwāq ; alerte. |

Total : 1 233 ; prochain n° = 1234. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p38.js : OK.
- `verif.js` (glossaires et p38) : 24 fiches, 1 746 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 334 | B 1 334 | C 1 334 | D 1 334.
  - Unité 191 (24 questions) : 6 par position ; première réponse : C (la dernière de l'unité 190 était B) ; aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 24 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 294 fiches de règles, erreurs 0, anomalies 0 ; rendu des 42 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
- `sal-01-p38.js` atteint ≈ 161 Ko : la prochaine unité ouvrira `sal-01-p39.js`, à déclarer dans `data/manifeste.js` (v1.75).
- Prochaine unité : 192 = fiches sal-01-15-29, -29b, -30, -31, -31b, -32 et -33 (le suiveur avertit l'imam, la fin de la prière du groupe, l'erreur sur le statut de l'imam, l'absence d'intention, le retour du voyageur). Sources : Mawāhib t. 2, p. 152–153 (Shamela 569/702–703) ; al-Dardīr / al-Dasūqī t. 1, p. 366–368 (Shamela 21604/365–367) ; al-Kharashī 91/419–421 ; al-Mawwāq 21611/662 et suivantes.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 191)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 28b ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.74 | glossaire-p3.js v2.02 | sal-01-p38.js v38.3 (≈ 161 Ko, partie close)
Quiz : A 1 334 | B 1 334 | C 1 334 | D 1 334 ; dernière réponse : D
Anomalies : 1 233 ; prochain n° = 1234 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 192 = sal-01-15-29 à -33, Mawāhib t. 2, p. 152–153 ; al-Dardīr t. 1, p. 366–368 ; nouvelle partie sal-01-p39.js
Textes attendus : aucun (lecture sur Shamela)
```
