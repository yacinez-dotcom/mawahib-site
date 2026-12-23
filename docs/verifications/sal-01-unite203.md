# Rapport de vérification — unité 203 (2026-12-24) : sal-01-16-23 à -28 (la prière du vendredi : les actes recommandés de celui qui fait le sermon)

**Unité :** fiches sal-01-16-23, -24, -24b, -25, -26, -26b, -27 et -28, à la suite dans `sal-01-p41.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 171–172 (Shamela 569, pages 721–722) : lemmes 23 à 28 ; 24b et 26b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 382–383 (Shamela 21604, pages 381–382).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/436–437) ;
- al-Mawwāq (21611/683, 687–689) ;
- ʿUlaysh (21614/426–428) ;
- Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/321) ;
- at-Tawḍīḥ (14442/565).

**Fichiers :**
- `data/lecons/sal/sal-01-p41.js` v41.2 (≈ 123 Ko) ;
- `data/glossaire-p3.js` v2.13, avec 3 termes ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.77, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite203\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1270 à 1272) : deux corrigées, une non résolue.

## Contrôles
1. **Traçabilité** : 62 fragments arabes contrôlés dans les pages citées. Premier passage : 3 manquants, tous dus à un mot collé au nom qui suit dans Shamela ; citations raccourcies, puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 23 : la Mudawwana et Ibn Bashīr, par al-Mawwāq ; Ibn Ḥabīb, par al-ʿAdawī ; Abū l-Ḥasan aṣ-Ṣaghīr et al-Lubāb, par al-Ḥaṭṭāb.
   - 24 : Ibn ʿAbd al-Barr, Ibn al-Ḥājib, Ibn ʿArafa et al-Lakhmī, par al-Ḥaṭṭāb ; al-Bājī et Ibn al-ʿArabī, par al-Mawwāq.
   - 24b : Ibn Ḥabīb, par al-Mawwāq.
   - 25 : Ibn ʿArafa et Ibn Hārūn, par al-Ḥaṭṭāb ; Ibn Shās et ʿIyāḍ, par al-Mawwāq.
   - 26 : la Mudawwana, Ibn al-Qāsim et Ashhab, par al-Ḥaṭṭāb.
   - 26b : Ibn Yūnus et Ashhab, par al-Mawwāq.
   - 27 : la Mudawwana, par al-Mawwāq ; Ibn ʿArafa, par al-Ḥaṭṭāb.
   - 28 : Ibn ʿArafa et Ibn Rushd, par al-Ḥaṭṭāb ; Ibn Ḥabīb, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 24, il corrige Khalīl : les deux pauses sont des sunna, non de simples actes recommandés (al-Ḥaṭṭāb et al-Dardīr d'accord).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 24 et 25.
   - **Hukm** : `sunna` pour 24 ; `mandub` pour les autres.
4. **Divergences notables** :
   - 23 : répondre au salut fait en chaire.
   - 26 : le remplacement, obligatoire ou recommandé pour l'imam.
   - 28 : l'appel lancé devant l'imam (rapporté, non tranché).
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1270 à 1272

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1270 | 27 | Al-Dasūqī (21604/381) : « دُونَ الْأَوَّلِ فِي الْفَصْلِ ». | **Corrigé** d'après al-Kharashī (91/437) : « فِي الْفَضْلِ ». |
| 1271 | 26 | Mawāhib (569/722), citation de la Mudawwana : « وَإِنْ صَلَّوْا الْجُمُعَةَ وَإِنْ تَقَدَّمَ », phrase inachevée. | **Non résolu**, non bloquant ; alerte en attente. |
| 1272 | 28 | Mawāhib (569/722), citation d'Ibn ʿArafa : « أَوْ بِالسَّيْفِ فَقَطْ ». | **Corrigé** d'après Ibn ʿArafa (16968/321) : « أو بالسفر فقط », en voyage seulement. |

Total : 1 272 ; prochain n° = 1273. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271.

## Contrôles techniques
- `node --check` : sal-01-p41.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p41) : 23 fiches, 1 785 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 412 | B 1 412 | C 1 412 | D 1 412.
  - Unité 203 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 202 était D) ; aucune position répétée, jonctions comprises ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 370 fiches de règles, erreurs 0, anomalies 0 ; rendu des 45 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 204 = fiches sal-01-16-28b, -28c, -29, -29b, -30, -30b et -31 (les sourates, qui assiste, prier le ẓuhr ce jour-là, l'autorisation du gouvernant), à la suite dans `sal-01-p41.js` (≈ 123 Ko ; ouvrir p42 si la partie devait dépasser ≈ 170 Ko). Sources : Mawāhib t. 2, p. 172–174 (Shamela 569/722–724) ; al-Dardīr / al-Dasūqī t. 1, p. 383–384 (Shamela 21604/382–383) ; al-Kharashī 91/437 et suivantes ; al-Mawwāq 21611/689 et suivantes ; ʿUlaysh 21614/428 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 203)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 28 ✓ (45 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.77 | glossaire-p3.js v2.13 | sal-01-p41.js v41.2 (≈ 123 Ko)
Quiz : A 1 412 | B 1 412 | C 1 412 | D 1 412 ; dernière réponse : D
Anomalies : 1 272 ; prochain n° = 1273 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1261, 1271)
Prochaine unité : 204 = sal-01-16-28b à -31 (7 fiches), Mawāhib t. 2, p. 172–174 ; al-Dardīr t. 1, p. 383–384
Textes attendus : aucun (lecture sur Shamela)
```
