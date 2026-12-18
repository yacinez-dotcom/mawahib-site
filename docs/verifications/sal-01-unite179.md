# Rapport de vérification — unité 179 (2026-12-18) : le retardataire et le takbīr d'entrée ; synthèse du faṣl sal-01-13

**Unité :** fiches sal-01-13-55, -56, -57, -58, -59 et la synthèse sal-01-13-syn, dans une nouvelle partie `sal-01-p36.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 132–135 (Shamela 569, pages 682–685).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 347–349 (Shamela 21604, pages 346–348).
**Témoins :** al-Kharashī et al-ʿAdawī (91/401–402) ; al-Mawwāq (21611/629–636).
**Fichiers :**
- `data/lecons/sal/sal-01-p36.js` v36.0 (nouvelle partie, ≈ 47 Ko ; `sal-01-p35.js` est figé à ≈ 193 Ko) ;
- `data/manifeste.js` v1.72 (ajout de p36) ;
- `data/glossaire-p3.js` v1.93, avec 2 termes : إِلْغَاء, الْعَقْدُ ;
- inchangés : plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite179\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente après cette unité (seuil : plus de 8). Deux anomalies nouvelles (n° 1207 et 1208, ci-dessous), précisées.

## Contrôles
1. **Traçabilité** : 96 fragments arabes cherchés, 96 trouvés dans les pages lues :
   - Mawāhib : 569/681–686 ;
   - sharḥ et ḥāshiya : 21604/345–349 ;
   - al-Kharashī et al-ʿAdawī : 91/400–405 ;
   - al-Mawwāq : 21611/629–636.

   Correction faite avant livraison : 59, citation d'al-Dardīr raccourcie d'un mot, collé dans Shamela au début du faṣl suivant (« الْإِحْرَامِوَلَمَّا »).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 55 : l'avis de la nullité si l'on se relève est de Zarrūq (Sharḥ al-Irshād), attribué à Mālik par al-Jazīrī ; l'avis contraire d'Ibn ʿAbd al-Salām (par at-Tawḍīḥ) ; la distinction rapportée par al-Dardīr (« وَقِيلَ ») est d'al-Hawwārī selon al-Dasūqī.
   - 57 : ceux qui jugent la prière valide sont Saʿīd b. al-Musayyab et Ibn Shihāb (Mawāhib, al-Dasūqī d'après al-Bunānī, al-Mawwāq) ; al-Kharashī porte d'autres noms (n° 1207).
   - 58 : l'avis de la continuation est d'Ibn al-Mawwāz (par Ibn Rushd et Ibn Yūnus ; par al-Lakhmī, sans condition) ; l'interruption, de Sanad.
   - 59 : l'avis selon lequel l'imam porte le takbīr d'entrée est rapporté de Mālik par at-Tawḍīḥ, qui le dit « شَاذَّةٌ ».
3. **Statuts** :
   - **rājiḥ** : 58 (continuer si l'on s'en souvient après l'inclinaison de la rakʿa suivante, al-Dardīr ; al-Dasūqī : « وَهَذَا هُوَ الْمُعْتَمَدُ »).
   - **shādh** : 59 (l'imam porte le takbīr d'entrée).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 5 fiches. Pour 55, le cas de la certitude de ne pas avoir rejoint l'imam reste non tranché (al-Dardīr : avis d'al-Hawwārī « الْأَظْهَرُ » ; al-Dasūqī, d'après al-ʿAdawī : Zarrūq).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 55 (Ibn ʿAbd al-Salām, « حَسَنٌ قَوِيٌّ ») ; 58 (le takbīr de la prosternation avec l'intention d'entrer suffit).
   - **Hukm** : `wajib`, nature `autre` (55, 57, 58) ; `mubah` (56) ; `fard`, nature `rukn` (59). Pour 55 et 56, le passage ne donne pas de terme de qualification : alerte « Qualification » dans la fiche.
4. **Divergences notables** (mentions de « ح », de « خِلَافًا لِـ » et de « عج » des pages 346–348 relevées) :
   - 55 : se relever quand on est sûr de ne pas avoir rejoint l'imam (Zarrūq ; Ibn ʿAbd al-Salām et al-Ḥaṭṭāb ; al-Dardīr ; al-Dasūqī).
   - 56 : qui est visé (al-Ḥaṭṭāb contre « الشَّارِحُ فِي الصَّغِيرِ » ; al-Dardīr).
   - 57 : le vendredi (al-Ḥaṭṭāb ; al-Dardīr, « وَهُوَ ظَاهِرٌ ») ; prière nulle ou valide (al-Laqānī) ; continuer, obligatoire ou recommandé (« خِلَافًا لِمَا نَقَلَهُ تت عَنْ الْجَلَّابِ »).
   - 58 : l'accord sur l'interruption (al-Kharashī ; al-Dardīr ; al-Dasūqī et al-Bunānī contre « عج ») ; « خِلَافٌ لَا تَرَدُّدٌ ».
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (5 sur 5). Variantes signalées : 56 (« أَجْزَأَهُ » ; « بِهِ »), 57 (« نَاسِيًا لَهُ »), 58 (« وَفِي تَكْبِيرِ السُّجُودِ »).
   - Termes : 2 nouveaux. Repris du glossaire tels quels : شَكّ, مَسْبُوق, رُكُوع, إِحْرَام, مَأْمُوم, مُرَاعَاةُ الْخِلَافِ, تَمَادِي, قَطْع, فَذّ, تَرَدُّد, سُجُود, اِسْتِئْنَاف. Le terme عَقْد du glossaire (l'intention formée dans le cœur) n'est pas repris : sens différent ici ; nouveau terme الْعَقْدُ (l'entrée en prière).
6. **Compréhension** : 56 à 59 se lisent ensemble : le takbīr de l'inclinaison avec l'intention d'entrer suffit ; sans elle, le suiveur continue puis refait ; pour la prosternation, hésitation ; sans aucun takbīr, on recommence.

## Synthèse du faṣl sal-01-13
Fiche `sal-01-13-syn` (type `synthese`) : le tableau est construit par le site à partir des 83 fiches du faṣl ; quiz de 8 questions, chacune renvoyant à une fiche (04, 15, 29, 39, 41, 43b, 47, 57), réponses relues sur la `regle_pratique` de ces fiches.

## Anomalies n° 1207 et 1208

| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1207 | 57 (91/402) | Al-Kharashī : « مُرَاعَاةً لِقَوْلِ سَنَدٍ وَابْنِ شَعْبَانَ بِالْإِجْزَاءِ » | Mawāhib (569/684) : « خِلَافَ سَعِيدٍ وَابْنِ شِهَابٍ » ; al-Dasūqī (21604/347) : « وَهُوَ ابْنُ شِهَابٍ وَسَعِيدُ بْنُ الْمُسَيِّبِ » ; al-Mawwāq (21611/634) : « عِنْدَ ابْنِ الْمُسَيِّبِ » | **Précisé** : lu Saʿīd et Ibn Shihāb ; non cité |
| 1208 | 58 (569/684) | Mawāhib, citant at-Tawḍīḥ : « نَصَّ عَلَى أَنَّهُ لَا يُجْزِئُهُ ذَلِكَ كَمَا فِي الرُّكُوعِ » | même page, al-Muqaddimāt : « وَإِنْ نَوَى بِتَكْبِيرِهِ السُّجُودَ وَالْإِحْرَامَ أَجْزَأَهُ » | **Précisé** : la négation paraît fautive ; non cité |

Total : 1 208 ; prochain n° = 1209. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p36.js v36.0, manifeste.js v1.72, glossaire-p3.js v1.93 : OK.
- `verif.js` (glossaires et p36) : 6 fiches (5 + synthèse), A 7 | B 7 | C 7 | D 7, 1 687 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 267 | B 1 267 | C 1 267 | D 1 267.
  - Unité 179 (28 questions, synthèse comprise) : 7 par position ; première réponse : D (la dernière de l'unité 178 était C).
  - Aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation ; la synthèse en a deux.
- Les 28 questions relues avec le choix désigné.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` : données de tout le site : 1 229 fiches de règles (plus les synthèses), 1 687 termes, erreurs 0, anomalies 0 ; rendu des 84 fiches du faṣl sal-01-13 (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
5 fiches et la synthèse `verifie`. **Faṣl sal-01-13 terminé.**

## Suite
- Le squelette s'arrête à la fin du faṣl sal-01-13. Prochaine étape : `SQUELETTE` du faṣl suivant du Kitāb al-Ṣalāt, qui commence dans Mawāhib au t. 2, p. 135 (Shamela 569/685) : « فَصْلٌ نُدِبَ لِإِمَامٍ خَشِيَ تَلَفَ مَالٍ أَوْ نَفْسٍ … اسْتِخْلَافٌ » (la désignation d'un remplaçant par l'imam).
- Le squelette ira dans `plan-p2.js` (≈ taille à vérifier avant ; découpage en `plan-p3.js` si nécessaire, avec accord pour toucher au socle si besoin).
- Le jalon de la fin du Kitāb al-Ṣalāt (rappel de l'étape 2, chargement par kitāb) n'est pas encore atteint.

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 179)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -13 ✓ (sal-01-13 : 83 fiches + synthèse)
Données : plan-p2.js v1.15 | manifeste.js v1.72 | glossaire-p3.js v1.93 | sal-01-p36.js v36.0 (≈ 47 Ko)
Quiz : A 1 267 | B 1 267 | C 1 267 | D 1 267 ; dernière réponse : B
Anomalies : 1 208 ; prochain n° = 1209 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 180 = SQUELETTE du faṣl sal-01-14 (istikhlāf), Mawāhib t. 2 à partir de p. 135 (Shamela 569/685), al-Dardīr t. 1 à partir de p. 349 (Shamela 21604/348)
Textes attendus : aucun (lecture sur Shamela)
```
