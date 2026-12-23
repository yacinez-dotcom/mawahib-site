# Rapport de vérification — unité 200 (2026-12-24) : sal-01-16-09 à -12 (la prière du vendredi : l'imam, le calife de passage, les deux sermons)

**Unité :** fiches sal-01-16-09, -10, -10b, -10c, -11, -11b et -12, à la suite dans `sal-01-p40.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 164–165 (Shamela 569, pages 714–715) : lemmes 09 à 12 ; 10b, 10c et 11b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 377–379 (Shamela 21604, pages 376–378).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/431–432) ;
- al-Mawwāq (21611/678–680) ;
- ʿUlaysh (21614/420–422) ;
- al-Zurqānī (14297/608).

**Fichiers :**
- `data/lecons/sal/sal-01-p40.js` v40.3 (≈ 154 Ko, plein) ;
- `data/glossaire-p3.js` v2.10, avec 6 termes ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.76, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite200\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 6 alertes en attente (seuil : plus de 8). Quatre anomalies nouvelles (n° 1259 à 1262).

## Contrôles
1. **Traçabilité** : 69 fragments arabes contrôlés par empreintes dans les pages citées. Premier passage : 4 manquants, tous dus à un mot collé au nom qui suit dans Shamela ; citations raccourcies, puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été rédigées d'après les pages lues.
2. **Attributions** :
   - 09 : Ibn al-Qāsim, Ashhab et Saḥnūn, par al-Mawwāq ; aṭ-Ṭarābulusī, al-Laqānī, Abū Ibrāhīm et Yūsuf ibn ʿUmar, par al-Ḥaṭṭāb.
   - 10 et 10b : la Mudawwana, par al-Ḥaṭṭāb et al-Mawwāq ; Ibn Yūnus, par al-Mawwāq.
   - 10c : Ibn Rushd, Ibn al-Qāsim et Mālik, par al-Mawwāq.
   - 11 : Ibn Kināna, Ibn Abī Ḥāzim et Sanad, par al-Ḥaṭṭāb ; Saḥnūn, par al-Dasūqī et al-Mawwāq ; al-Bisāṭī, par al-Dasūqī.
   - 11b : Ibn al-Qāsim et Ibn al-Mājishūn, par al-Kharashī.
   - 12 : Ibn al-ʿArabī, Sanad et Ibn ʿArafa, par al-Ḥaṭṭāb ; Ibn Bazīza, par al-Kharashī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. En 11, al-Dardīr l'expose comme la règle sans employer le mot : la fiche le dit. En 12, il écarte l'avis d'Ibn al-ʿArabī, qu'al-Ḥaṭṭāb cite en premier.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 09 (un imam non voyageur suffit) et 11 (il justifie le choix de Khalīl).
   - **Hukm** : `wajib` et `shart`, sauf 10 (`mandub`, `autre`) et 11 (`wajib`, `autre`).
4. **Divergences notables** :
   - 09 : faut-il que le village n'ait personne pour prêcher ?
   - 10 : l'exception vaut-elle pour tout émir ?
   - 11 : le remplacement de l'imam, recommandé ou obligatoire.
   - 12 : l'invocation pour le souverain.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (7 sur 7).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1259 à 1262

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1259 | 09 | Le même savant est « ابْنِ غَلَّابٍ » chez al-Dasūqī (21604/376) et ʿUlaysh (21614/420), « ابْنُ عَلَاقٍ » chez al-Kharashī (91/431), al-Mawwāq (21611/679) et al-Zurqānī (14297/608). | **Précisé** ; nom laissé hors de la fiche. |
| 1260 | 09 | Al-Jazūlī, chez al-Ḥaṭṭāb (569/714) : fin de phrase altérée, qu'al-Ḥaṭṭāb signale lui-même. | **Précisé** : le sens est donné par al-Dasūqī (21604/376). |
| 1261 | 11 | « ابْنُ الْكَرُوفِ » (569/715) ou « ابْنُ الْكَدُوفِ » (91/432), auteur d'al-Wāfī. | **Non résolu**, non bloquant ; alerte en attente. |
| 1262 | 11b | Al-Dasūqī (21604/377) : « سَقَطَتْ الْجَمَاعَةُ عَنْهُمْ ». | **Corrigé** d'après ʿUlaysh (21614/422) : il s'agit de la prière du vendredi. |

Total : 1 262 ; prochain n° = 1263. Non résolus : 48, dont 6 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261.

## Contrôles techniques
- `node --check` : sal-01-p40.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p40) : 26 fiches, 1 774 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 389 | B 1 389 | C 1 389 | D 1 389.
  - Unité 200 (28 questions) : 7 par position ; première réponse : A (la dernière de l'unité 199 était B) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 347 fiches de règles, erreurs 0, anomalies 0 ; rendu des 22 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 201 = fiches sal-01-16-13, -14, -15, -16, -16b, -17 et -18 (assister au sermon, se tourner vers l'imam, prêcher debout, qui est tenu à la prière du vendredi), dans une nouvelle partie `sal-01-p41.js` (v41.0 ; p40 est figé à ≈ 154 Ko ; manifeste v1.77). Sources : Mawāhib t. 2, p. 165–169 (Shamela 569/715–719) ; al-Dardīr / al-Dasūqī t. 1, p. 379–381 (Shamela 21604/378–380) ; al-Kharashī 91/432 et suivantes ; al-Mawwāq 21611/681 et suivantes ; ʿUlaysh 21614/422 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 200)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 12 ✓ (22 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.76 | glossaire-p3.js v2.10 | sal-01-p40.js v40.3 (≈ 154 Ko, plein)
Quiz : A 1 389 | B 1 389 | C 1 389 | D 1 389 ; dernière réponse : C
Anomalies : 1 262 ; prochain n° = 1263 ; alertes en attente : 6 (1132, 1146, 1182, 1184, 1193, 1261)
Prochaine unité : 201 = sal-01-16-13 à -18 (7 fiches), Mawāhib t. 2, p. 165–169 ; al-Dardīr t. 1, p. 379–381
Textes attendus : aucun (lecture sur Shamela)
```
