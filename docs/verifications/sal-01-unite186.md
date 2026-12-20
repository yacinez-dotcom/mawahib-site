# Rapport de vérification — unité 186 (2026-12-20) : sal-01-15-07 à -12 (les trois milles, le nomade, les autres, les prières raccourcies, la prière manquée, le marin)

**Unité :** fiches sal-01-15-07 à -12, à la suite dans `sal-01-p37.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 144–145 (Shamela 569, pages 694–695) : lemmes 07 à 12.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 360–361 (Shamela 21604, pages 359–360).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/412–413) ;
- al-Mawwāq (21611/649–652) ;
- Mukhtaṣar seul (11355/55–57).

**Fichiers :**
- `data/lecons/sal/sal-01-p37.js` v37.2 (≈ 139 Ko) ;
- `data/glossaire-p3.js` v1.99, avec 11 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.73, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite186\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Une anomalie nouvelle (n° 1219, ci-dessous), précisée.

## Contrôles
1. **Traçabilité** : 97 fragments arabes, tous trouvés dans les pages lues (contrôle par empreintes) :
   - Mawāhib : 569/693–696 ;
   - sharḥ et ḥāshiya : 21604/358–361 ;
   - al-Kharashī et al-ʿAdawī : 91/411–414 ;
   - al-Mawwāq : 21611/649–653 ;
   - Mukhtaṣar seul : 11355/55–57.

   Précautions prises avant livraison : trois fins de phrase de Mawāhib sont collées au lemme suivant (« فَرْحُونٍص », « وَقْتُهَاص », « بَيِّنَةٍص ») ; les citations s'arrêtent avant, et les fiches 08, 11 et 12 le signalent en alerte.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 07 : Muṭarrif et Ibn al-Mājishūn d'après Mālik (al-Dasūqī, al-Kharashī), avec Ibn Kināna par Ibn Ḥabīb (al-Mawwāq) ; Ibn Rushd (interprétation) et al-Bājī (avis distinct) ; Abū ʿUmar ; ʿAbd al-Wahhāb par Sanad ; Ibn Nājī, Abū Mahdī, al-Burzulī, Ibn ʿArafa, par al-Ḥaṭṭāb.
   - 08 : le texte sur le nomade est cité par al-Ḥaṭṭāb sans nom d'auteur (alerte) ; Ibn Bashīr.
   - 09 : at-Tawḍīḥ et al-Ṭirāz, par al-Ḥaṭṭāb ; Ibn Bashīr, par al-Mawwāq.
   - 10 : at-Tawḍīḥ, al-Bisāṭī, Ibn al-Furāt, Ibn ʿAskar, al-Irshād et al-Maʿūna, par al-Ḥaṭṭāb ; Ibn Shās, par al-Mawwāq.
   - 11 : la Mudawwana (al-Ḥaṭṭāb, al-Mawwāq) ; l'avis « وَقِيلَ » rapporté par Abū Ibrāhīm, que dit ignorer Ibn Nājī ; al-Lakhmī.
   - 12 : Mālik, al-Shāfiʿī, Aḥmad b. Ḥanbal, Sālim (par Ibn Wahb), al-Ṭirāz, Ibn Nājī et son shaykh, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **mashhūr** : 07 (les jardins habités).
   - **rājiḥ** : 07 (Abū ʿUmar : « وَهُوَ الصَّحِيحُ مِنْ مَذْهَبِهِ »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 07 (les trois milles comptent dans la distance, avec al-Burzulī, contre Ibn Nājī).
   - **Hukm** : `sunna`, nature `shart` (07 à 09) ; `sunna`, nature `autre` (10 à 12). Alerte « Qualification » dans les six fiches.
4. **Divergences notables** (mentions de « بْن », « عبق », « خش », « خِلَافًا لِـ » et « وَقِيلَ » des pages 359–360 relevées) :
   - 07 : compter les trois milles ; le bourg de jumuʿa ; la portée de la divergence (ʿAbq et al-Kharashī contre Bn).
   - 08 : le sens de « الْحَيّ » (al-Dasūqī contre al-ʿAdawī).
   - 09 à 12 : aucune divergence entre al-Ḥaṭṭāb et al-Dardīr / al-Dasūqī ; en 12, l'avis contraire d'Aḥmad b. Ḥanbal est hors de l'école.
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan v1.18 (6 sur 6). Les six matn figurent dans le Mukhtaṣar seul (un appel de note « ٢ » après « بِأَهْلِهِ »).
   - Termes : 11 nouveaux. Repris du glossaire tels quels : تَأْوِيلَانِ, الْوَقْتُ الضَّرُورِيُّ, الظُّهْرَانِ, سَفَرِيَّة, حَضَرِيَّة, فَائِتَة, قَضَاء.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalie n° 1219

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1219 | 07 | Al-Dasūqī (21604/359) donne d'abord à Ibn Rushd l'avis que le rapport des trois milles explique la Mudawwana (« وَهُوَ اخْتِيَارُ ابْنِ رُشْدٍ »), puis écrit « وَلَيْسَتْ تَفْسِيرًا لَهَا كَمَا قَالَ ابْنُ رُشْدٍ ». Al-Kharashī et al-ʿAdawī (« وَهَذَا التَّأْوِيلُ لِابْنِ رُشْدٍ ») vont dans le premier sens. | **Précisé** : la fiche suit al-Kharashī et al-ʿAdawī ; alerte dans la fiche. |

Total : 1 219 ; prochain n° = 1220. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p37.js v37.2, glossaire-p3.js v1.99 : OK.
- `verif.js` (glossaires et p37) : 17 fiches, A 18 | B 18 | C 18 | D 18, 1 723 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 304 | B 1 304 | C 1 304 | D 1 304.
  - Unité 186 (24 questions) : 6 par position ; première réponse : A (la dernière de l'unité 185 était C ; l'ordre des deux premières questions de la fiche 07 a été inversé pour l'éviter).
  - Aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Termes repris : 0 écart avec le glossaire.
- `controle_site.py` :
  - données de tout le site : 1 264 fiches de règles (plus les synthèses), 1 723 termes, erreurs 0, anomalies 0 ;
  - rendu des 12 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 187 = fiches sal-01-15-13 à -16 (la fin du raccourcissement au retour, pas en dessous de la distance, l'exception du Mecquois à ʿArafa, celui qui revient sur ses pas, celui qui allonge son chemin sans excuse), selon la longueur du commentaire. Sources : Mawāhib t. 2, p. 145–146 et suivantes (Shamela 569/695–697) ; al-Dardīr / al-Dasūqī t. 1, p. 361 (Shamela 21604/360) ; al-Kharashī 91/413 ; al-Mawwāq 21611/652 et suivantes.

## ÉTAT DU PROJET — 2026-12-20 (fin de l'unité 186)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 12 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.73 | glossaire-p3.js v1.99 | sal-01-p37.js v37.2 (≈ 139 Ko)
Quiz : A 1 304 | B 1 304 | C 1 304 | D 1 304 ; dernière réponse : A
Anomalies : 1 219 ; prochain n° = 1220 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 187 = sal-01-15-13 et suivantes, Mawāhib t. 2, p. 145 et suiv. ; al-Dardīr t. 1, p. 361
Textes attendus : aucun (lecture sur Shamela)
```
