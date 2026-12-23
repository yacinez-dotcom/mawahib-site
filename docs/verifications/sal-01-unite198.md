# Rapport de vérification — unité 198 (2026-12-23) : sal-01-16-01 à -04b (la prière du vendredi : le temps, le lieu, la mosquée)

**Unité :** fiches sal-01-16-01, -02, -02b, -03, -03b, -04 et -04b, à la suite dans `sal-01-p40.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 158–160 (Shamela 569, pages 708–710) : lemmes 01 à 04 ; 02b, 03b et 04b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 372–375 (Shamela 21604, pages 371–374).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/426–429) ;
- al-Mawwāq (21611/670–674) ;
- Mukhtaṣar seul (11355/58).

**Fichiers :**
- `data/lecons/sal/sal-01-p40.js` v40.1 (≈ 60 Ko) ;
- `data/glossaire-p3.js` v2.08, avec 2 termes ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.76, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite198\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 5 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1250 à 1252), précisées.

## Contrôles
1. **Traçabilité** : 64 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 4 manquants (mots collés à la phrase suivante dans Shamela, ou coupure de page) ; citations raccourcies ou coupées par « … », puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 01 : Ibn al-Qāsim, par al-Ḥaṭṭāb (Ibn ʿArafa) ; la Mudawwana, par al-Ḥaṭṭāb et al-Kharashī.
   - 02 : Ibn ʿAttāb et ʿIyāḍ, par al-Ḥaṭṭāb ; Muṭarrif, Ibn al-Mājishūn et ʿĪsā, par al-Dasūqī ; at-Tūnisī et Saḥnūn, par al-Ḥaṭṭāb.
   - 02b : Ibn Bashīr et Mālik, par al-Mawwāq ; Ibn al-Ḥājib, par al-Dasūqī ; Abū ʿImrān, par al-ʿAdawī.
   - 03 : Sanad, Ibn Nājī et Yūsuf ibn ʿUmar, par al-Ḥaṭṭāb ; Ibn Rushd, par al-Mawwāq.
   - 03b : Yaḥyā ibn ʿUmar, par al-Dasūqī et al-ʿAdawī.
   - 04 : at-Tawḍīḥ et Sanad, par al-Ḥaṭṭāb ; Abū Muḥammad, par al-Mawwāq.
   - 04b : al-Bājī, par al-Mawwāq.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. En 02, il s'écarte de l'avis que ʿIyāḍ a jugé plus juste (« وَصُحِّحَ » chez Khalīl). En 03b, l'avis répandu est confirmé, mais la pratique a suivi l'avis contraire (« وَقَدْ جَرَى الْعَمَلُ بِهِ ») : la règle pratique dit les deux.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 04 (il défend la formule de Khalīl contre al-Mawwāq).
   - **Hukm** : `wajib`, nature `shart`, sauf 04 (nature `autre`). Alerte « Qualification » dans les sept fiches.
4. **Divergences notables** :
   - 02 : garder ou non une rakʿa pour le ʿaṣr.
   - 02b : condition de validité ou d'obligation.
   - 03 : la mosquée proche mais hors du village (al-Dardīr contre Sanad, relevé par al-Ḥaṭṭāb).
   - 03b : plusieurs mosquées dans une ville.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1250 à 1252

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1250 | 01 | Al-Dasūqī (21604/371) : « أَيْ أَوْقَعَ الْخُطْبَةَ بَعْدَ الزَّوَالِ », où le sens demande « ou bien ». | **Précisé** ; alerte. |
| 1251 | 03 | Al-Dardīr (21604/373) et al-Kharashī : « بَرَاحِ حَجَرٍ », sans doute un verbe (« entouré de pierres »). | **Précisé** d'après l'explication d'al-Dasūqī ; alerte. |
| 1252 | 03b | Al-Dasūqī (21604/374) : « لَا فِي الْعَتِيقِ », où le sens demande « sauf dans l'ancienne ». | **Précisé** ; alerte. |

Total : 1 252 ; prochain n° = 1253. Non résolus : 47, dont 5 alertes en attente : 1132, 1146, 1182, 1184, 1193.

## Contrôles techniques
- `node --check` : sal-01-p40.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p40) : 11 fiches, 1 762 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 374 | B 1 374 | C 1 374 | D 1 374.
  - Unité 198 (28 questions) : 7 par position ; première réponse : B (la dernière de l'unité 196 était A) ; aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 332 fiches de règles, erreurs 0, anomalies 0 ; rendu des 7 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 199 = fiches sal-01-16-05, -05b, -06, -06b, -07, -07b, -08 et -08b, à la suite dans `sal-01-p40.js`. Sources : Mawāhib t. 2, p. 160–164 (Shamela 569/710–714) ; al-Dardīr / al-Dasūqī t. 1, p. 375–377 (Shamela 21604/374–376) ; al-Kharashī 91/429–431 ; al-Mawwāq 21611/674 et suivantes.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 198)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 04b ✓ (96 segments)
Données : plan-p2.js v1.19 | manifeste.js v1.76 | glossaire-p3.js v2.08 | sal-01-p40.js v40.1 (≈ 60 Ko)
Quiz : A 1 374 | B 1 374 | C 1 374 | D 1 374 ; dernière réponse : A
Anomalies : 1 252 ; prochain n° = 1253 ; alertes en attente : 5 (1132, 1146, 1182, 1184, 1193)
Prochaine unité : 199 = sal-01-16-05 à -08b (8 fiches), Mawāhib t. 2, p. 160–164 ; al-Dardīr t. 1, p. 375–377
Textes attendus : aucun (lecture sur Shamela)
```
