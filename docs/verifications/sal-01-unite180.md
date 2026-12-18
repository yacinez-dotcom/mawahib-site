# Rapport de vérification — unité 180 (2026-12-18) : squelette du faṣl sal-01-14 et premières fiches (remplacement de l'imām)

**Unité :**
- squelette du faṣl sal-01-14 (« فَصْلٌ نُدِبَ لِإِمَامٍ … اسْتِخْلَافٌ », le remplacement de l'imām) : 23 segments ;
- fiches sal-01-14-01, -01b, -01c, -01d, -01e, -01f, à la suite dans `sal-01-p36.js`.

**Sources :**
- Mawāhib al-Jalīl, t. 2, p. 135–138 (Shamela 569, pages 685–688) pour le squelette ; p. 135–137 pour les fiches ;
- Mukhtaṣar seul : Shamela 11355, pages 54–55.

**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 349–358 (Shamela 21604, pages 348–357) ; p. 349–351 pour les fiches.
**Témoins :** al-Kharashī et al-ʿAdawī (91/403–410) ; al-Mawwāq (21611/637–642).
**Fichiers :**
- `data/plan-p2.js` v1.16 (faṣl sal-01-14, ≈ 130 Ko) ;
- `data/lecons/sal/sal-01-p36.js` v36.1 (≈ 94 Ko) ;
- `data/glossaire-p3.js` v1.94, avec 4 termes : خَلِيفَة, مُسْتَخْلِف, عَجْز, سَبْقُ الْحَدَثِ ;
- inchangés : manifeste.js v1.72, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite180\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1209 et 1210, ci-dessous), précisées.

## Squelette sal-01-14
- **Composition :** 23 segments :
  - 5 lemmes du « ص » de Mawāhib (p. 135–138). Le premier est long : l'empêchement de l'imam et ses causes, jusqu'à « اسْتِخْلَافٌ ».
  - 18 segments absents du « ص », pris dans le matn d'al-Dardīr (t. 1, p. 350–357) et contrôlés sur le Mukhtaṣar seul (11355/54–55). Ils portent les suffixes b, c… du lemme qui les précède (01b à 01k, 02b à 02d, 04b à 04f).
- **Début et fin :**
  - Le faṣl commence à Mawāhib 569/685 (t. 2, p. 135) et à al-Dardīr 21604/348.
  - Il s'arrête avant « فَصْلٌ سُنَّ لِمُسَافِرٍ غَيْرِ عَاصٍ بِهِ وَلَاهٍ » (sal-01-15 ; Mawāhib 569/689, al-Dardīr 21604/357).
- **Segment complété :** 02 (« ص » : « وَأَتَمُّوا وُحْدَانًا » ; la fin « أَوْ بَعْضُهُمْ أَوْ بِإِمَامَيْنِ » d'après al-Dardīr).
- **Contrôle :** chaque `titre_ar` a été cherché tel quel dans Mawāhib, dans le matn d'al-Dardīr, chez al-Kharashī et (sans voyelles) dans le Mukhtaṣar seul :
  - les 5 lemmes figurent dans Mawāhib ; 01, 02 et 03 diffèrent d'al-Dardīr (n° 1209) ;
  - les 23 segments figurent dans le Mukhtaṣar seul, sauf 04c, où l'éditeur insère une glose (n° 1210) ;
  - 21 des 23 figurent mot pour mot dans le matn d'al-Dardīr ; les deux autres sont 01 (variante du « ص ») et 04d (« الْمَسْبُوقُ », n° 1210).

## Anomalies n° 1209 et 1210

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1209 | sal-01-14-01, -02, -03 | Le « ص » de Mawāhib diffère d'al-Dardīr en trois endroits. Voir le détail sous le tableau. | **Précisé** : chaque variante est notée en commentaire du plan ; 01 l'expose dans ses alertes. |
| 1210 | sal-01-14-01c, -01i, -04, -04c, -04d, -04f | Variantes des témoins (al-Dardīr, al-Kharashī, al-Mawwāq, Mukhtaṣar seul). Voir le détail sous le tableau. | **Précisé** : notées en commentaire du plan ; 01c l'expose dans ses alertes. |

Détail du n° 1209 :
- **01 :** le « ص » et al-Kharashī portent « أَوْ ذَكَرَهُ » ; al-Dardīr et al-Mawwāq portent « أَوْ ذِكْرِهِ ». Al-Ḥaṭṭāb cite « أَوْ سَبْقِ حَدَثٍ أَوْ ذَكَرَهُ » dans son commentaire. Le plan suit le « ص » ; le sens est le même.
- **02 :** le « ص » porte « وَأَتَمُّوا وُحْدَانًا », et al-Ḥaṭṭāb le cite aussi avec « وَ » dans son commentaire de 01. Al-Dardīr, al-Kharashī, al-Mawwāq et le Mukhtaṣar seul ont « أَوْ ». Le plan retient « أَوْ », qui énumère les cas de validité après « كَأَنْ اسْتَخْلَفَ مَجْنُونًا ».
- **03 :** le « ص » porte « وَصَحَّتْ ». Al-Dardīr, al-Kharashī et le Mukhtaṣar seul ont « وَصِحَّتُهُ ». Le commentaire d'al-Ḥaṭṭāb va dans ce sens (« أَيْ شَرْطُ صِحَّةِ الِاسْتِخْلَافِ »). Le plan retient « وَصِحَّتُهُ ».

Détail du n° 1210 :
- **01c :** al-Mawwāq lit « وَلَمْ تَبْطُلْ ».
- **01i :** le lemme d'al-Kharashī s'arrête à « إنْ قَرُبَ » ; il cite « وَإِنْ بِجُلُوسِهِ » dans son commentaire.
- **04 :** al-Kharashī lit « بِالْأَوْلَى ».
- **04c :** le Mukhtaṣar seul insère « اي لهم ان يقدموا من يتم الصلاه » avant « فكاجنبي » : glose de l'éditeur.
- **04d :** al-Dardīr lit « الْمَسْبُوقِ ». Le plan retient « الْمَسْبُوقُ », avec al-Kharashī, car le mot est sujet de « جَلَسَ ».
- **04f :** al-Kharashī et al-Mawwāq lisent « سُبِّحَ » ; le plan suit al-Dardīr (« سَبَّحَ »).

Total : 1 210 ; prochain n° = 1211. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles des fiches
1. **Traçabilité** : 106 fragments arabes, tous trouvés dans les pages lues :
   - Mawāhib : 569/685–688 ;
   - sharḥ et ḥāshiya : 21604/348–352 ;
   - al-Kharashī et al-ʿAdawī : 91/403–405 ;
   - al-Mawwāq : 21611/636–638 ;
   - Mukhtaṣar seul : 11355/54–55.

   Corrections faites avant livraison :
   - 01 : la citation d'al-Ḥaṭṭāb sur le nombre de suiveurs (« … أَكْثَرَ مِنْ وَاحِدٍ ») est coupée par un changement de page dans Shamela. Elle s'arrête désormais à « خَلْفَ الْإِمَامِ », et la fin est rendue en français.
   - 01d, 01e, 01f : les qualifications citaient le matn d'al-Dardīr coupé par ses parenthèses. Elles citent maintenant al-Kharashī (« وَنُدِبَ لَهُمْ أَيْضًا الِاسْتِخْلَافُ », etc.).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 01 : trois avis sur l'imam qui n'a qu'un suiveur. Le suiveur achève seul : Ibn al-Qāsim (al-Ḥaṭṭāb, d'après le rasm cité ; al-Kharashī ; al-Dasūqī). Il interrompt et recommence : Aṣbagh (Nawāzil Saḥnūn, par al-Ḥaṭṭāb). Il est désigné et fait ce que fait un remplaçant : avis rapporté sans attribution (« وَقِيلَ »).
   - 01 : le tashhīr pour l'impureté est d'Ibn Rushd (al-Dasūqī d'après Bn ; al-Mawwāq).
   - 01c : la nullité est « مُخَرَّجٌ لِابْنِ بَشِيرٍ ». Quand les fidèles ne reviennent pas avec le remplaçant, la non-nullité est d'Ibn Rushd et la nullité d'Ibn al-Mawwāz, par al-Lakhmī.
   - 01d : Ibn Nāfiʿ (attendre l'imam qui a fait signe) ; Mālik et ses compagnons, par Abū ʿUmar (al-Mawwāq).
   - 01f : al-Bājī, Ibn Bashīr, Ibn al-Qāsim, Ibn Rushd et Ibn Ḥabīb, tous par al-Mawwāq.
3. **Statuts** :
   - **mashhūr** : 01 (Ibn Rushd, pour l'impureté) ; 01d (avis de Mālik et de ses compagnons, « الْقَوْلِ الْمَشْهُورِ » selon al-Dasūqī).
   - **rājiḥ** : 01f (Ibn al-Qāsim, « هُوَ الصَّوَابُ » selon Ibn Rushd ; alerte : ce n'est pas un tashhīr).
   - **qawl** : avis d'Aṣbagh, d'Ibn Nāfiʿ, d'Ibn Ḥabīb, l'avis déduit par Ibn Bashīr et l'avis « وَقِيلَ ».
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches, avec deux réserves :
     - 01, l'imam qui n'a qu'un suiveur : non tranché ;
     - 01c, les fidèles qui savaient : al-Dasūqī corrige al-Dardīr (nullité « بِلَا خِلَافٍ »), sans formule de muʿtamad.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01. Il propose d'élargir les exceptions de la règle « كُلُّ مَا أَبْطَلَ صَلَاةَ الْإِمَامِ أَبْطَلَ صَلَاةَ الْمَأْمُومِ ».
   - **Hukm** :
     - `mandub`, nature `autre` : 01, 01b, 01d ;
     - `mandub`, nature `adab` : 01e, 01f ;
     - `wajib`, nature `autre` : 01c (le retour avec le remplaçant, d'après « لَا بُدَّ »).
     - Pour 01b à 01f, le segment n'a pas de terme propre ou se rattache au « نُدِبَ » de 01 : alerte « Qualification » dans la fiche.
4. **Divergences notables** (mentions de « خِلَافًا لِـ », de « بْن », de « عبق » et de « شب » des pages 348–350 relevées) :
   - 01 : le saignement de nez visé (l'objection rapportée par al-Dardīr, la réponse de Bn par al-Dasūqī, al-Kharashī) ; délaisser le remplacement (« يُكْرَهُ » chez al-Dasūqī, « وَلَهُ تَرْكُ » chez al-Kharashī).
   - 01b : le moment de la désignation (Abū Muḥammad ; l'avis rapporté par Ibn Yūnus).
   - 01c : les fidèles qui savaient (al-Dardīr et al-Kharashī ; al-Dasūqī).
   - 01f : l'incapacité (al-Dasūqī ; al-Kharashī) ; « سُنَّة » chez al-Bājī et « نُدِبَ » chez al-Dardīr.
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (6 sur 6).
   - Termes : 4 nouveaux. Repris du glossaire tels quels : اسْتِخْلَاف, مُسْتَخْلَف, رُعَاف, رُكْن, رُكُوع, سُجُود, إِشَارَة, أَفْذَاذ, خِلَافُ الْأَوْلَى, حَدَث, بِنَاء.
   - Le terme دَبّ du glossaire (avancer pour rejoindre le rang) n'est pas repris en 01b : son sens y est voisin mais différent. Le geste est expliqué en français.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. 01 donne les causes ; 01b à 01f décrivent la manière de faire le remplacement.

## Contrôles techniques
- `node --check` : plan-p2.js v1.16, sal-01-p36.js v36.1, glossaire-p3.js v1.94 : OK.
- `verif.js` (glossaires et p36) : 12 fiches, A 13 | B 13 | C 13 | D 13, 1 691 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 273 | B 1 273 | C 1 273 | D 1 273.
  - Unité 180 (24 questions) : 6 par position ; première réponse : A (la dernière de l'unité 179 était B).
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` :
  - données de tout le site : 1 235 fiches de règles (plus les synthèses), 1 691 termes, erreurs 0, anomalies 0 ;
  - rendu des 6 fiches du faṣl sal-01-14 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`. Squelette du faṣl sal-01-14 en place (23 segments).

## Suite
Prochaine unité : sal-01-14-01g à -02d, soit 8 fiches :
- 01g (l'imam incapable recule) ;
- 01h (se tenir le nez) ;
- 01i (le remplaçant avance) ;
- 01j et 01k (un autre que le remplaçant désigné ; un fou désigné) ;
- 02 (achever seuls, ou derrière deux imams) ;
- 02b (sauf le vendredi) ;
- 02c et 02d (la lecture du remplaçant).

Sources : Mawāhib t. 2, p. 136–137 (Shamela 569/686–687), al-Dardīr t. 1, p. 351–353 (Shamela 21604/350–352).

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 180)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -13 ✓ | sal-01-14 : squelette (23 segments), fiches 01 à 01f vérifiées
Données : plan-p2.js v1.16 (≈ 130 Ko) | manifeste.js v1.72 | glossaire-p3.js v1.94 | sal-01-p36.js v36.1 (≈ 94 Ko)
Quiz : A 1 273 | B 1 273 | C 1 273 | D 1 273 ; dernière réponse : C
Anomalies : 1 210 ; prochain n° = 1211 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 181 = sal-01-14-01g à -02d (8 fiches), Mawāhib t. 2, p. 136–137 ; al-Dardīr t. 1, p. 351–353
Textes attendus : aucun (lecture sur Shamela)
```
