# Rapport de vérification — unité 182 (2026-12-18) : remplacement de l'imām (suite) — sal-01-14-02c à -04c

**Unité :** fiches sal-01-14-02c, -02d, -03, -04, -04b, -04c, à la suite dans `sal-01-p36.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 137–138 (Shamela 569, pages 687–688) : lemmes 03 et 04 ; segments 02c, 02d, 04b et 04c absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 353–355 (Shamela 21604, pages 352–354).
**Témoins :** al-Kharashī et al-ʿAdawī (91/406–408) ; al-Mawwāq (21611/639–641).
**Fichiers :**
- `data/lecons/sal/sal-01-p36.js` v36.3 (≈ 183 Ko, figé : la suite ira dans `sal-01-p37.js`) ;
- `data/glossaire-p3.js` v1.96, avec 2 termes : عَقْدُ الرُّكُوعِ, مُبَيَّضَة ;
- `data/plan-p2.js` v1.17 (titre de 04c corrigé, n° 1213) ;
- inchangés : manifeste.js v1.72, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite182\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1212 et 1213, ci-dessous), précisée et corrigée.

## Point de lecture : l'ordre du texte de Khalīl (segments 03 à 04c)
Les quatre commentaires s'accordent : le passage « وَإِلَّا فَإِنْ صَلَّى لِنَفْسِهِ … كَعَوْدِ الْإِمَامِ لِإِتْمَامِهَا وَإِنْ جَاءَ بَعْدَ الْعُذْرِ فَكَأَجْنَبِيٍّ » est en désordre dans les copies.
- Al-Ḥaṭṭāb : « هَذَا مُفَرَّعٌ عَلَى قَوْلِهِ: وَإِنْ جَاءَ بَعْدَ الْعُذْرِ فَكَأَجْنَبِيٍّ », comme chez Ibn al-Ḥājib.
- Al-Dardīr : le copiste de la copie au propre (« نَاسِخَ الْمُبَيَّضَةِ ») l'a déplacé ; la réponse du premier « وَإِلَّا » est sous-entendue.
- Al-Kharashī : « أَجْمَعَ مَنْ يُعْتَدُّ بِهِ مِنْ شُرَّاحِهِ » ; al-Mawwāq : « فِيهِ نَقْصٌ وَتَقْدِيمٌ وَتَأْخِيرٌ ».

Les fiches suivent cette lecture : 03 (la condition et la nullité pour les suiveurs) ; 04 (la prière propre de celui qui est entré après l'empêchement) ; 04c (il ne peut pas remplacer l'imam). Le plan garde l'ordre du texte ; 04 et 04c se renvoient l'une à l'autre.

## Contrôles
1. **Traçabilité** : 93 fragments arabes, tous trouvés dans les pages lues :
   - Mawāhib : 569/685–688 ;
   - sharḥ et ḥāshiya : 21604/348–355 ;
   - al-Kharashī et al-ʿAdawī : 91/403–408 ;
   - al-Mawwāq : 21611/636–641 ;
   - Mukhtaṣar seul : 11355/54–55.

   Corrections faites avant livraison :
   - 03 : citation d'al-Kharashī rectifiée (« فَتَبْطُلُ عَلَيْهِمْ دُونَهُ », et non « بَطَلَتْ … »).
   - 02c, 04, 04b : citations sans points de suspension intérieurs ; 02d : citation du matn d'al-Dardīr sans ses parenthèses.
   - 03 et 02d : citations coupées par un changement de page dans Shamela (la Mudawwana, par al-Mawwāq ; Ibn Yūnus) raccourcies.
   - Le terme صَلَاةٌ جَهْرِيَّةٌ, prévu comme nouveau, existait déjà : repris tel quel.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 03 : la nullité pour les suiveurs : mashhūr selon Ibn Bashīr, « الْأَصَحّ » selon al-Lubāb (par al-Ḥaṭṭāb) ; l'avis contraire est d'Ibn Shās et d'autres (par al-Dasūqī).
   - 04 : Saḥnūn (« وِتْر » / « شَفْع »), al-Māzarī, Ibn ʿAbdūs, l'avis « وَقِيلَ » rapporté par Ibn al-Ḥājib, at-Tawḍīḥ.
   - 04b : nullité : Yaḥyā b. ʿUmar (mashhūr, suivi par Khalīl selon al-Dasūqī) ; validité : Ibn al-Qāsim ; l'explication est d'Ibn Rushd.
3. **Statuts** :
   - **mashhūr** : 03 (Ibn Bashīr) ; 04b (Yaḥyā b. ʿUmar, al-Dasūqī).
   - **qawl** : 03 (Ibn Shās et d'autres) ; 04 (« وَقِيلَ ») ; 04b (Ibn al-Qāsim).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches. Réserves : 02c, recommandation « فِيمَا يَظْهَرُ » (déduite) ; 04b, l'exception du saignement de nez qui permet de reprendre (al-Dardīr, d'après ʿAj) est rejetée par al-Dasūqī.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 03 (la prière du remplaçant non qualifié est valide, « وَالظَّاهِرُ », sans texte trouvé) ; 04 (contre at-Tawḍīḥ, la divergence s'applique aussi à celui qui prie pour lui-même).
   - **Hukm** : `mandub` (02c) ; `wajib`, nature `autre` (02d) ; `wajib`, nature `shart` (03) ; `haram`, nature `mubtil` (04, 04b, 04c). Alerte « Qualification » en 02c (qualification déduite) et en 04 (pas de terme dans le passage).
4. **Divergences notables** (mentions de « عج », « بْن », « عبق », « خِلَافًا لِـ » des pages 352–354 relevées) :
   - 02c : le statut, « نَدْبًا فِيمَا يَظْهَرُ » (al-Dardīr) ou proposition d'un commentateur (al-Kharashī).
   - 03 : la prière du remplaçant non qualifié (valide selon al-Ḥaṭṭāb, al-Dardīr et al-Kharashī ; gâtée selon al-Nawādir, au vendredi).
   - 04 : la raison donnée pour la 3e rakʿa (al-Dardīr ; al-Dasūqī : « تَعْلِيلٌ فَاسِدٌ ») ; celui qui prie pour lui-même (at-Tawḍīḥ ; al-Ḥaṭṭāb).
   - 04b : l'exception du saignement de nez (al-Dardīr ; al-Dasūqī) ; la restriction propre à al-Kharashī.
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan v1.17 (6 sur 6).
   - Termes : 2 nouveaux. Repris du glossaire tels quels : مُسْتَخْلَف, صَلَاةٌ جَهْرِيَّةٌ, الْفَاتِحَة, صَلَاةٌ سِرِّيَّةٌ, اسْتِخْلَاف, مُتَنَفِّل, مُفْتَرِض, بِنَاء, شَفْع, وِتْر, حَدَث, رُعَاف, اِقْتِدَاء. Le terme أَجْنَبِيّ du glossaire (homme étranger à une femme) n'est pas repris en 04c : sens différent ; expliqué en français.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule ; 03, 04 et 04c se lisent ensemble, et les fiches le disent.

## Anomalies n° 1212 et 1213

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1212 | 04b (21604/354) | Al-Dardīr : « فَعَلُوا فِعْلًا قَبْلَ عَوْدِهِ لَهُمْ أَمْ لَا إنْ كَانَ رُعَافٌ بِنَاءً » ; al-Dasūqī commente « (قَوْلُهُ لَا إنْ كَانَ إلَخْ) ». Un « لَا » paraît tombé. | **Précisé** : lu « أَمْ لَا، لَا إنْ كَانَ » ; alerte dans la fiche. |
| 1213 | plan, sal-01-14-04c | Le titre français du squelette (unité 180) faisait de l'imam le sujet de « وَإِنْ جَاءَ بَعْدَ الْعُذْرِ فَكَأَجْنَبِيٍّ » ; les commentateurs y voient le fidèle entré après l'empêchement. | **Corrigé** : plan-p2.js v1.17. |

Total : 1 213 ; prochain n° = 1214. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p36.js v36.3, glossaire-p3.js v1.96, plan-p2.js v1.17 : OK.
- `verif.js` (glossaires et p36) : 25 fiches, A 26 | B 26 | C 26 | D 26, 1 696 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 286 | B 1 286 | C 1 286 | D 1 286.
  - Unité 182 (24 questions) : 6 par position ; première réponse : B (la dernière de l'unité 181 était D).
  - Aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Titres, titres arabes et matn des 19 fiches du faṣl identiques au plan : 0 écart.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` :
  - données de tout le site : 1 248 fiches de règles (plus les synthèses), 1 696 termes, erreurs 0, anomalies 0 ;
  - rendu des 19 fiches du faṣl sal-01-14 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : sal-01-14-04d, -04e, -04f, -05 (4 fiches) et la synthèse du faṣl sal-01-14, dans une nouvelle partie `sal-01-p37.js` (manifeste v1.73). Sources : Mawāhib t. 2, p. 138 (Shamela 569/688) ; al-Dardīr t. 1, p. 355–358 (Shamela 21604/354–357).

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 182)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -13 ✓ | sal-01-14 : squelette (23 segments), fiches 01 à 04c vérifiées (19/23)
Données : plan-p2.js v1.17 | manifeste.js v1.72 | glossaire-p3.js v1.96 | sal-01-p36.js v36.3 (≈ 183 Ko, figé)
Quiz : A 1 286 | B 1 286 | C 1 286 | D 1 286 ; dernière réponse : A
Anomalies : 1 213 ; prochain n° = 1214 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 183 = sal-01-14-04d à -05 (4 fiches) + synthèse du faṣl, nouvelle partie sal-01-p37.js ; Mawāhib t. 2, p. 138 ; al-Dardīr t. 1, p. 355–358
Textes attendus : aucun (lecture sur Shamela)
```
