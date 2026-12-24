# Rapport de vérification — unité 235 (2026-12-24) : les funérailles (qui lave : fin des règles du conjoint, la famille, l'étranger, la proche parente)

**Unité :** fiches sal-01-21-06b, -07, -07b, -08, -09, -09b, -10, -11 (8 fiches), à la suite dans `sal-01-p47.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 211–212 (Shamela 569, pages 761–762). Les segments 06b, 07b et 09b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 408–410 (Shamela 21604, pages 407–409).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/468–470) ;
- al-Mawwāq (21611/750–752) ;
- ʿUlaysh (21614/470–471) ;
- at-Tawḍīḥ (14442/626, 631–633).

**Fichiers :**
- `data/lecons/sal/sal-01-p47.js` v47.1 (≈ 89 Ko) ;
- `data/glossaire-p3.js` v2.34 (3 termes : « رَجْعِيَّة », « أَوْلِيَاء », « رِقّ ») ;
- inchangés : plan-p3.js v1.6, manifeste.js v1.84, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite235\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les quatre anomalies nouvelles sont corrigées.

## Contrôles
1. **Traçabilité** : les fragments arabes des fiches ont été cherchés, sans voyelles ni espaces, dans les pages des six ouvrages ; tous sont trouvés, et le livre annoncé est le bon, sauf les lectures proposées (n° 1369 à 1372).
2. **Attributions** : 07, la règle sur la veuve remariée est un avis personnel d'Ibn Yūnus ; Ibn al-Qāsim a d'abord permis, puis déconseillé, dans le cas de la sœur.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. En 11, al-Dardīr ne choisit pas ; c'est al-Dasūqī qui tranche, « وَهُوَ الرَّاجِحُ ».
   - **Mashhūr** : 07b (la femme répudiée), 10.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 08 (absence de famille) ; 11 (il rapporte que la seconde lecture est la plus juste).
   - **Hukm** : `mandub` (06b, 09), `makruh` (07), `haram` (07b, pour la femme répudiée), `mubah` (08), `fard` (09b, 10, d'après le lavage lui-même), `wajib` (11, couvrir).
4. **Divergences notables** :
   - 07b : pourquoi l'épouse des gens du Livre peut laver : propreté (al-Kharashī) ou absence d'intention exigée (al-Dasūqī, ʿUlaysh).
   - 09b, 10 : un non-musulman peut-il laver un musulman ? (al-Kharashī, al-Dasūqī, al-Ḥaṭṭāb).
   - 11 : couvrir tout le corps (al-Lakhmī) ou du nombril aux genoux (ʿĪsā, at-Tūnisī).
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « أَجْنَبِيّ » (09b), que le glossaire définit par rapport à une femme.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. À la relecture, « belle-fille », ambigu en français, est remplacé par « la femme de son fils » (10). La fiche 08 (esclavage) est écrite au passé.

## Anomalies n° 1369 à 1372

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1369 | 07 | Al-Dasūqī (21604/408) : « أَحَبُّ إلَيَّ مِنْ أَنْ لَا تُغَسِّلَهُ », sens inversé. | **Corrigé** d'après al-Mawwāq et ʿUlaysh : sans « مِنْ ». |
| 1370 | 07b | Al-Mawwāq (21611/751) : « لَيْسَ لِلْمُسْلِمِ غُسْلُ زَوْجَتِهِ إلَّا بِحَضْرَةِ الْمُسْلِمِينَ », mots manquants. | **Corrigé** d'après at-Tawḍīḥ (14442/631) : son épouse chrétienne, et c'est elle qui le lave en présence de musulmans. |
| 1371 | 08 | At-Tawḍīḥ (14442/632) : « إباحة الضبط ». | **Corrigé** d'après Khalīl et les commentaires : « الوطء ». |
| 1372 | 10 | Mawāhib (569/762) : « يُعَلِّمُهُ النِّسَاءَ وَيُغَسِّلْنَهُ ». | **Corrigé** d'après al-Kharashī, al-Dasūqī et at-Tawḍīḥ : elles lui apprennent, et il lave. |

Total : 1 372 ; prochain n° = 1373. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p47.js, glossaire-p3.js : OK.
- `verif.js` : 1 858 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 597 | B 1 597 | C 1 597 | D 1 597.
  - Unité 235 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 234 était C) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 545 fiches, erreurs 0, anomalies 0 ; rendu des 16 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 236 = sal-01-21-12, -13, -14, -14b, -14c, -15, -16 et -16b (8 fiches : ablution sèche du défunt, blessés, lavage d'une femme). Sources : Mawāhib t. 2, p. 212 (Shamela 569/762) ; al-Dardīr / al-Dasūqī t. 1, p. 410–411 (Shamela 21604/409–410) ; al-Kharashī 91/470–471 ; al-Mawwāq 21611/752–753 ; ʿUlaysh 21614/471–472 ; at-Tawḍīḥ 14442/630 et suite. À la suite dans `sal-01-p47.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 235)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 11 ✓ (16 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.84 | glossaire-p3.js v2.34 | sal-01-p47.js v47.1
Quiz : A 1 597 | B 1 597 | C 1 597 | D 1 597 ; dernière réponse : C
Anomalies : 1 372 ; prochain n° = 1373 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 236 = sal-01-21-12 à -16b (8 fiches), Mawāhib t. 2, p. 212 ; al-Dardīr t. 1, p. 410–411
Textes attendus : aucun (lecture sur Shamela)
```
