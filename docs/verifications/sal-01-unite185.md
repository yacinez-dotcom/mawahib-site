# Rapport de vérification — unité 185 (2026-12-20) : sal-01-15-01 à -06 (la prière du voyageur : statut, distance, conditions, début)

**Unité :** fiches sal-01-15-01 à -06, à la suite dans `sal-01-p37.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 139–144 (Shamela 569, pages 689–694) : lemmes 01 à 06, avec les furūʿ du lemme 06.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 358–360 (Shamela 21604, pages 357–359).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/410–412) ;
- al-Mawwāq (21611/643–649) ;
- Mukhtaṣar seul (11355/55–57).

**Fichiers :**
- `data/lecons/sal/sal-01-p37.js` v37.1 (≈ 96 Ko) ;
- `data/glossaire-p3.js` v1.98, avec 15 termes ;
- inchangés : plan-p2.js v1.18, manifeste.js v1.73, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite185\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1217 et 1218, ci-dessous), précisées.

## Contrôles
1. **Traçabilité** : 154 fragments arabes, tous trouvés dans les pages lues (contrôle par empreintes, `frags.py` / `fh.py` / `__fcheck`) :
   - Mawāhib : 569/689–694 ;
   - sharḥ et ḥāshiya : 21604/357–359 ;
   - al-Kharashī et al-ʿAdawī : 91/410–412 ;
   - al-Mawwāq : 21611/643–649 ;
   - Mukhtaṣar seul : 11355/55–57.

   Corrections faites avant livraison :
   - 02 : la citation de Yaḥyā b. ʿUmar commence au mot entier « وَنُقِلَ ».
   - 05 : le nom de Saḥnūn, collé au lemme suivant dans Mawāhib (« وَسَحْنُونٍص »), n'est plus cité seul ; la citation des deux auteurs s'arrête au mot précédent.
   - 01 et 02 : la remarque sur le « مَجَازٌ مُرْسَلٌ » et la phrase « وَالْمَشْهُورُ أَنَّهُ تَحْدِيدٌ لَا تَقْرِيبٌ » sont rendues à al-ʿAdawī : elles sont dans sa ḥāshiya, et non dans le sharḥ d'al-Kharashī.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 01 : sunna mashhūr (ʿIyāḍ, par al-Dasūqī) ; obligatoire (Ashhab), recommandé (al-Abharī), permis (certains compagnons, par al-Bājī), tous par al-Mawwāq ; voyage de péché : mashhūr de Mālik (al-Bājī, Ibn Nājī), contre Ziyād ; al-Lakhmī, Ibn Nājī, Ibn Shaʿbān, al-Fākihānī, par al-Ḥaṭṭāb.
   - 02 : la Mudawwana, Samāʿ Ashhab, Yaḥyā b. ʿUmar et Ibn al-Jallāb (par at-Tawḍīḥ), Ibn Rushd, Ibn al-Qāsim (par Ibn ʿArafa) ; al-Rajrājī et al-Māzarī ; Zarrūq ; Ibn Yūnus (par al-Mawwāq).
   - 03 : Mālik (al-Mabsūṭ), Ibn al-Mawwāz, Ibn al-Mājishūn et al-Bājī, par al-Ḥaṭṭāb ; Ibn Rushd, par al-Mawwāq.
   - 04 : Ibn al-Qāsim et la Mudawwana (par at-Tawḍīḥ), Abū ʿImrān, al-Lakhmī, Ibn Nājī, Sanad.
   - 05 : Ibn al-Qāsim (al-ʿUtbiyya) et Ibn al-Mawwāz ; Ibn al-Ḥājib (« الْأَصَحُّ ») ; Ibn al-Mājishūn et Saḥnūn ; Mālik, Ibn Yūnus et Ibn ʿArafa, par al-Mawwāq.
   - 06 : Ibn ʿAbd al-Salām, Sanad, Ibn Bashīr, al-Ubbī et Ibn ʿArafa, Zarrūq, Ibn Saḥnūn, Muḥammad b. ʿAbd al-Ḥakam, al-Ṭirāz, par al-Ḥaṭṭāb ; Muṭarrif et Ibn al-Mājishūn, par al-Dasūqī et al-Kharashī ; Ibn al-Ḥājj, par al-Mawwāq.
3. **Statuts** :
   - **mashhūr** : 01 (sunna ; le pécheur par son voyage ne raccourcit pas) ; 03 (la mer comme la terre) ; 06 (al-Kharashī ; Ibn Bashīr par al-Mawwāq).
   - **rājiḥ** : 02 (Ibn al-Qāsim, selon al-Ḥaṭṭāb) ; 05 (« الْأَصَحُّ » selon Ibn al-Ḥājib).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches. En 03, le muʿtamad (détail d'Ibn al-Mawwāz) va contre le tarjīḥ d'al-Ḥaṭṭāb (ʿAbd al-Malik) : signalé en divergence.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01 (lecture de « لَاهٍ ») ; 02 (pas de reprise à trente-six milles) ; 03 (ʿAbd al-Malik) ; 04 (Sanad lu comme restriction) ; 06 (pas de raccourcissement au mouillage).
   - **Hukm** : `sunna`, nature `autre` (01) ; `sunna`, nature `shart` (02 à 06). Alerte « Qualification » dans les six fiches.
4. **Divergences notables** (mentions de « بْن », « عبق », « خش », « خِلَافًا لِـ » et « وَقِيلَ » des pages 357–359 relevées) :
   - 01 : la reprise du pécheur et du voyageur par divertissement (al-Kharashī contre al-Dardīr, al-Dasūqī d'après Bn et al-ʿAdawī) ; le voyage réprouvé.
   - 02 : la reprise à trente-six milles ; la durée ; la longueur du mille.
   - 03 : le voyage par terre et par mer (al-Ḥaṭṭāb et al-Kharashī contre al-Dasūqī et al-ʿAdawī).
   - 04 : la tournée (Ibn Nājī, al-Ḥaṭṭāb et Ibn ʿArafa sur Sanad).
   - 05 : le séjour prévu en chemin.
   - 06 : le côté par où l'on part (ʿAbq, Bn, Ibn al-Ḥājj) ; le départ par mer.
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan v1.18 (6 sur 6). Les six matn figurent dans le Mukhtaṣar seul ; en 06, un appel de note (« ١: ») sépare « الْبَلَدِيُّ » de « الْبَسَاتِينَ ».
   - Termes : 15 nouveaux. Repris du glossaire tels quels : قَصْرُ الصَّلَاةِ, مُسَافِر, سُنَّةٌ مُؤَكَّدَة, آبِق, عَاقّ, الْعَاصِي بِسَفَرِهِ, مِيل, الإِعَادَةُ فِي الوَقْتِ, الإِعَادَةُ أَبَدًا, تَلْفِيق.
   - Le terme ذِرَاع du glossaire (défini pour une autre question) n'est pas repris ; « coudée » est dit en français.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1217 et 1218

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1217 | 03 | Mawāhib (569/692) lit « وَالظَّاهِرُ قَوْلُ ابْنِ عَبْدِ الْمَلِكِ » ; le même passage dit « وَحَمَلَ الْبَاجِيُّ قَوْلَ عَبْدِ الْمَلِكِ », et al-Dasūqī « قَوْلُ عَبْدِ الْمَلِكِ » (Ibn al-Mājishūn). | **Précisé** : lu « عَبْدِ الْمَلِكِ » ; alerte dans la fiche. |
| 1218 | 05 | Al-Mawwāq lit « قُصِدَتْ دُفْعَةً » ; al-Dardīr et al-Kharashī : « بِفَتْحِ الدَّالِ ». | **Précisé** : le plan garde « دَفْعَةً » ; alerte dans la fiche. |

Total : 1 218 ; prochain n° = 1219. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p37.js v37.1, glossaire-p3.js v1.98 : OK.
- `verif.js` (glossaires et p37) : 11 fiches, A 12 | B 12 | C 12 | D 12, 1 712 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 298 | B 1 298 | C 1 298 | D 1 298.
  - Unité 185 (24 questions) : 6 par position ; première réponse : C (la dernière de l'unité 183 était B).
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Termes repris : 0 écart avec le glossaire.
- `controle_site.py` :
  - données de tout le site : 1 258 fiches de règles (plus les synthèses), 1 712 termes, erreurs 0, anomalies 0 ;
  - rendu des 6 fiches de l'unité : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 186 = fiches sal-01-15-07 à -12 (l'autre interprétation des trois milles, le nomade, les autres ; les prières raccourcies, la prière manquée en voyage, le marin). Sources : Mawāhib t. 2, p. 144–145 (Shamela 569/694–695) ; al-Dardīr / al-Dasūqī t. 1, p. 360 (Shamela 21604/359) ; al-Kharashī 91/412 et suivantes ; al-Mawwāq 21611/649 et suivantes. Les fiches iront dans `sal-01-p37.js`.

## ÉTAT DU PROJET — 2026-12-20 (fin de l'unité 185)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ | sal-01-15 : fiches 01 à 06 ✓ (73 segments)
Données : plan-p2.js v1.18 | manifeste.js v1.73 | glossaire-p3.js v1.98 | sal-01-p37.js v37.1 (≈ 96 Ko)
Quiz : A 1 298 | B 1 298 | C 1 298 | D 1 298 ; dernière réponse : C
Anomalies : 1 218 ; prochain n° = 1219 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 186 = sal-01-15-07 à -12, Mawāhib t. 2, p. 144–145 ; al-Dardīr t. 1, p. 360
Textes attendus : aucun (lecture sur Shamela)
```
