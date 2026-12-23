# Rapport de vérification — unité 187 (2026-12-23) : sal-01-15-13 à -16b (fin du raccourcissement, pas en dessous de la distance, le Mecquois, le retour, le détour, l'errant)

**Unité :** fiches sal-01-15-13, -13b, -14, -15, -16 et -16b, à la suite dans `sal-01-p37.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 145–147 (Shamela 569, pages 695–697) : lemmes 13, 14, 15 et 16 ; 13b et 16b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 361–362 (Shamela 21604, pages 360–361).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/413–414) ;
- al-Mawwāq (21611/652–654) ;
- Mukhtaṣar seul (11355/55–57).

**Fichiers :**
- `data/lecons/sal/sal-01-p37.js` v37.3 (≈ 187 Ko) ;
- `data/glossaire-p3.js` v2.00, avec 9 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.73, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite187\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Une anomalie nouvelle (n° 1220, ci-dessous), précisée.

## Contrôles
1. **Traçabilité** : 113 fragments arabes, tous trouvés dans les pages lues (contrôle par empreintes) :
   - Mawāhib : 569/689–697 (la fiche 13b renvoie au commentaire du segment 02) ;
   - sharḥ et ḥāshiya : 21604/357–362 ;
   - al-Kharashī et al-ʿAdawī : 91/410–415 ;
   - al-Mawwāq : 21611/643–656 ;
   - Mukhtaṣar seul : 11355/55–57.

   Précaution prise avant livraison : en 16, la fin du commentaire d'al-Ḥaṭṭāb est collée au lemme suivant (« التَّقْصِيرِص ») ; la citation est prise chez al-Kharashī, et la fiche le signale.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 13 : la Mudawwana, Ibn al-Qāsim, Ashhab, al-Qāḍī, les deux frères et al-Majmūʿa, par Ibn ʿArafa (cité par al-Ḥaṭṭāb) ; ʿAbd al-Malik et Saḥnūn (al-Nawādir).
   - 13b : al-Dardīr ; Ibn Rushd, par al-Kharashī ; al-Shaykh Sālim et les autres distances, par al-ʿAdawī.
   - 14 : Mālik, Sanad, Ibn al-Qāsim, al-Burzulī, Nāfiʿ et al-Lakhmī, par al-Ḥaṭṭāb ; Ibn ʿArafa, al-Bājī et Ibn Rushd, par al-Mawwāq ; al-Zarqānī, par al-Dasūqī.
   - 15 : Mālik (al-Mudawwana) et Ibn Yūnus, par al-Mawwāq ; Ibn al-Mājishūn, Ibn ʿAbd al-Salām et al-Lakhmī, par al-Ḥaṭṭāb.
   - 16 : Ibn ʿArafa et al-Māzarī, par al-Mawwāq ; at-Tawḍīḥ, par Bn (al-Dasūqī).
   - 16b : Mālik (al-Majmūʿa), par al-Kharashī ; Ibn Nāfiʿ, Ibn Shās et Ibn al-Ḥājib, par al-Mawwāq.
3. **Statuts** :
   - **mashhūr** : 15 (le texte de Khalīl, d'après al-Ḥaṭṭāb).
   - **rājiḥ** : 13b (pas de reprise entre trente-six et quarante milles, al-ʿAdawī d'après al-Ḥaṭṭāb).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches. En 13, il est confirmé pour l'arrivée à destination ; pour le retour chez soi, al-Dardīr d'un côté, al-Dasūqī et al-Kharashī de l'autre, divergent (signalé).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 13 (Khalīl vise l'arrivée à destination) ; 13b (renvoi au segment 02) ; 14 (Khalīl suit l'avis auquel Mālik est revenu).
   - **Hukm** : `haram` en 13b (al-Dardīr : « أَيْ يَحْرُمُ ») ; `sunna` dans les autres fiches (nature `autre` en 13 et 14, `shart` en 15, 16 et 16b). Alerte « Qualification » dans les six fiches.
4. **Divergences notables** (mentions de « بْن », « عبق », « طفى », « خِلَافًا لِـ » et « وَقِيلَ » des pages 360–361 relevées) :
   - 13 : la fin du raccourcissement au retour ; la lecture de Khalīl.
   - 13b : la prière raccourcie à trente-six milles.
   - 14 : le retour sans rite restant (al-Dardīr et al-Kharashī contre Bn et al-Ḥaṭṭāb) ; l'habitant de ʿArafa.
   - 15 : le lieu de séjour (al-Ḥaṭṭāb et al-Kharashī contre al-Dardīr ; al-ʿAdawī).
   - 16 : la prière de celui qui a raccourci quand même (Bn contre al-ʿAdawī).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan v1.18 (6 sur 6). Les six matn figurent dans le Mukhtaṣar seul, en tenant compte des variantes déjà notées : « رَاجِعٍ », « عَادِلٍ », « هَائِمٍ وَطَالِبِ », « يُعْلَمَ قَطْعُ » (n° 1215, 1216), rappelées en alerte dans les fiches 15, 16 et 16b.
   - Termes : 9 nouveaux. Repris du glossaire tels quels : الإِعَادَةُ أَبَدًا, عُذْر, هَائِم.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. Celle de la fiche 13 expose les deux avis sur le retour, faute d'accord entre al-Dardīr et al-Dasūqī.

## Anomalie n° 1220

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1220 | 16 | Al-Mawwāq (21611/653–654) : « وَإِلَّا فَقَالَ أَشْهَبُ: إنْ لَمْ يَقْصِدْ إلَّا التَّرَخُّصَ » est suivi, en haut de la page suivante, de « تَخَرَّجَ قَصْرُهُ عَلَى قَوْلِ مَالِكٍ فِي مَسْحِ لَابِسِ الْخُفِّ » : la réponse d'Ashhab semble manquer. | **Précisé** : passage non exploité ; alerte dans la fiche. |

Total : 1 220 ; prochain n° = 1221. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p37.js v37.3, glossaire-p3.js v2.00 : OK.
- `verif.js` (glossaires et p37) : 23 fiches, A 24 | B 24 | C 24 | D 24, 1 732 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 310 | B 1 310 | C 1 310 | D 1 310.
  - Unité 187 (24 questions) : 6 par position ; première réponse : C (la dernière de l'unité 186 était A).
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Termes repris : 0 écart avec le glossaire.
- `controle_site.py` :
  - données de tout le site : 1 270 fiches de règles (plus les synthèses), 1 732 termes, erreurs 0, anomalies 0 ;
  - rendu des 18 fiches sal-01-15 faites : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
- `sal-01-p37.js` atteint ≈ 187 Ko : la prochaine unité ouvrira une nouvelle partie, `sal-01-p38.js`, à déclarer dans `data/manifeste.js` (fichier de données ; aucun code ne change).
- Prochaine unité : 188 = fiches sal-01-15-17, -17b, -18, -18b, -19 et -19b (celui qui attend des compagnons, l'entrée dans sa ville, l'ancien résident de La Mecque, l'entrée dans son lieu de résidence ou chez l'épouse). Sources : Mawāhib t. 2, p. 147–148 (Shamela 569/697–698) ; al-Dardīr / al-Dasūqī t. 1, p. 362–363 (Shamela 21604/361–362) ; al-Kharashī 91/414–415 ; al-Mawwāq 21611/654 et suivantes.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 187)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 16b ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.73 | glossaire-p3.js v2.00 | sal-01-p37.js v37.3 (≈ 187 Ko, partie close)
Quiz : A 1 310 | B 1 310 | C 1 310 | D 1 310 ; dernière réponse : C
Anomalies : 1 220 ; prochain n° = 1221 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 188 = sal-01-15-17 à -19b, Mawāhib t. 2, p. 147–148 ; al-Dardīr t. 1, p. 362–363 ; nouvelle partie sal-01-p38.js
Textes attendus : aucun (lecture sur Shamela)
```
