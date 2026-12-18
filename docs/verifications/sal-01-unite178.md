# Rapport de vérification — unité 178 (2026-12-18) : place des femmes, monture, autres priorités, tirage au sort, le retardataire (takbīr, rattrapage, s'incliner avant le rang)

**Unité :** fiches sal-01-13-49, -50, -50b, -50c, -51, -52, -53, -54, à la suite dans `sal-01-p35.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 129–132 (Shamela 569, pages 679–682).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 344–347 (Shamela 21604, pages 343–346).
**Témoins :** al-Kharashī et al-ʿAdawī (91/399–401) ; al-Mawwāq (21611/627–631).
**Fichiers :**
- `data/lecons/sal/sal-01-p35.js` v35.2 (≈ 193 Ko) : **partie figée** ; l'unité suivante ouvre `sal-01-p36.js` (avec ajout au manifeste) ;
- `data/glossaire-p3.js` v1.92, avec 7 termes : أَوْرَع, وَرِع, تَشَاحّ, اقْتِرَاع, بَانٍ, تَحْمِيد, دَبّ ;
- inchangés : manifeste.js v1.71, plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite178\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente après cette unité (seuil : plus de 8). Cinq anomalies nouvelles (n° 1202 à 1206, ci-dessous), dont une non résolue (1205).

## Contrôles
1. **Traçabilité** : 161 fragments arabes cherchés, 160 trouvés dans les pages lues :
   - Mawāhib : 569/678–685 ;
   - sharḥ et ḥāshiya : 21604/342–348 ;
   - al-Kharashī et al-ʿAdawī : 91/398–406 ;
   - al-Mawwāq : 21611/627–640.

   Le fragment non trouvé est attendu : « أَيْ هَرْوَلَةٍ », dans la définition de خَبَب reprise du glossaire (passage antérieur).

   Corrections faites avant livraison : 51 et 53, deux citations raccourcies d'un mot, collé dans Shamela au « ص » suivant (« الْإِمَامُص », « الْمَشْهُورِص ») ; 53, « وَقَضَى الْقَوْلَ » et « وَبَنَى الْفِعْلَ » avec le wāw, comme dans le texte.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 50 : la phrase sur la dispute de deux cavaliers est donnée à Ibn Rushd dans la citation que rapporte al-Ḥaṭṭāb, sans l'attribuer à ʿAbd al-Ḥaqq ; la précision sur le cas de location est d'al-Ḥaṭṭāb (remarque, non préférence).
   - 50b : l'avis du neveu est de Saḥnūn (al-Kharashī, al-Dasūqī) ; le refus de l'étendre au père est d'al-Māzirī, contre al-Lakhmī.
   - 50c : « تَمْهِيدٌ » sur le tirage au sort : Shihāb al-Dīn, tel que le nomme al-Mawwāq.
   - 52 : l'avis du takbīr en toute situation est de ʿAbd al-Malik (par Zarrūq, cité par al-Ḥaṭṭāb) ; l'avis contraire est tiré par Sanad d'un propos de Mālik.
   - 54 : les trois avis viennent de Mālik (Mudawwana ; Ashhab ; Ibn Ḥabīb) ; l'approbation d'Ibn al-Qāsim est d'Abū Isḥāq (al-Tūnisī selon al-Dasūqī).
3. **Statuts** :
   - **mashhūr** : 52 (se lever sans takbīr après la première ou la troisième rakʿa, al-Ḥaṭṭāb) ; 54 (avis de Mālik dans la Mudawwana, al-Kharashī).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches. Pour 53, le muʿtamad sur le qunūt (ne pas le faire) est celui d'al-Dasūqī, contre al-Dardīr ; pour 54, avancer incliné est « الْمُعْتَمَدُ خِلَافًا لِأَشْهَبَ ».
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 52 (takbīr une fois debout, avec al-Maghribī) ; 54 (réserve de la dernière rakʿa).
   - **Hukm** : `mandub`, nature `adab` (49) ; `mandub`, nature `autre` (50, 50b, 54) ; `mubah` (50c) ; `sunna` (51, 52 : renvoi à la fiche sal-01-06-26) ; `wajib` (53). Pour 50, 50c, 51, 52 et 53, le passage ne donne pas de terme de qualification : alerte « Qualification » dans la fiche.
4. **Divergences notables** (mentions de « ح », de « خِلَافًا لِـ » et de « خش » des pages 343–346 relevées) :
   - 49 : diriger des femmes étrangères seules (al-Shabībī ; Mālik par Ibn Nāfiʿ ; al-Dasūqī, « وَفِي ح »).
   - 50b : l'oncle et le neveu (al-Dardīr ; Saḥnūn ; al-Māzirī) ; définition du scrupuleux (al-Dardīr, al-Kharashī).
   - 51 : retard dans la prosternation (réprouvé ; « وَقِيلَ إنَّهُ حَرَامٌ »).
   - 52 : trois avis (al-Dasūqī, d'après « ح »).
   - 53 : le qunūt (al-Dardīr ; al-Dasūqī ; al-Kharashī) ; les formules (« خِلَافًا لِمَا فِي عبق »).
   - 54 : le trot (al-Dardīr ; al-Dasūqī et al-Bunānī ; al-Kharashī) ; la distance (« خِلَافًا لِمَا فِي خش ») ; « قَائِمًا » (al-Ḥaṭṭāb et al-Dardīr d'accord).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8). Variantes signalées : 50b (« وَعَلَى غَيْرِهِمْ » chez al-Dardīr), 50c (« لِكِبَرٍ »), 51 (ordre « لِسُجُودٍ أَوْ رُكُوعٍ » ; fin absente du « ص »), 54 (« لِآخَرِ », n° 1191 ; « خَشَى »).
   - Termes : 7 nouveaux. Repris du glossaire tels quels : خُنْثَى, إِمَام, صَفّ, دَابَّة, عَدْل, فَاسِق, كِبْر, مَسْبُوق, رُكُوع, سُجُود, تَشَهُّد, قَاضٍ, تَسْمِيع, قُنُوت, فُرْجَة, خَبَب. Le terme قَضَاء (rattrapage hors du temps) et le terme بِنَاء (reprise après interruption) ne sont pas repris : sens différent ici ; nouveau terme بَانٍ, en face de قَاضٍ déjà défini.
6. **Compréhension** :
   - 51 à 54 se lisent ensemble : entrer sans attendre, se lever avec ou sans takbīr, compléter (récitation rattrapée, gestes à la suite), s'incliner avant le rang.
   - 53 donne deux exemples complets (maghrib, ʿishāʾ).

## Anomalies n° 1202 à 1206

| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1202 | 50c (91/400 ; 21604/344) | Al-Kharashī : « لَا لِكِبَرٍ » ; lemme d'al-Dasūqī : « لَا لِكِبَرٍ » | al-Dardīr (21604/344) : « لَا لِكِبْرٍ بِسُكُونِ الْبَاءِ » | **Précisé** : le plan suit al-Dardīr |
| 1203 | 51 (91/400 ; 21611/629) | Al-Kharashī et al-Mawwāq : « لِسُجُودٍ أَوْ رُكُوعٍ » | Mawāhib (569/680), al-Dardīr (21604/344) : « لِرُكُوعٍ أَوْ سُجُودٍ » | **Précisé** : le plan suit Mawāhib et al-Dardīr |
| 1204 | 54 (21604/345) | Al-Dardīr : « مَنْ خَشَى » et « فَوَاتُ رَكْعَةٍ » | Mawāhib (569/681), al-Kharashī (91/400), al-Mawwāq (21611/630) : « خَشِيَ فَوَاتَ » | **Précisé** : le plan suit « خَشِيَ فَوَاتَ » |
| 1205 | 54 (569/681 ; 21604/345) | Mawāhib : « وَصَرَّحَ بِالِاتِّفَاقِ عَلَيْهِ ابْنُ عَزْمٍ فِي شَرْحِ الرِّسَالَةِ » | al-Dasūqī, rapportant « ح » : « وَصَرَّحَ ابْنُ حَزْمٍ بِالِاتِّفَاقِ عَلَيْهِ » | **Non résolu** : nom incertain ; laissé tel que l'écrit Mawāhib, signalé dans la fiche, non bloquant |
| 1206 | 53 (21604/345) | Al-Dasūqī : « وَذَهَبَ أَبُو حَنِيفَةَ إلَّا أَنَّهُ يَقْضِي » | al-ʿAdawī (91/400) : « وَذَهَبَ أَبُو حَنِيفَةَ إلَى الْقَضَاءِ فِيهِمَا » | **Précisé** : lu « إلَى » ; non cité |

Total : 1 206 ; prochain n° = 1207. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p35.js v35.2, glossaire-p3.js v1.92 : OK.
- `verif.js` (glossaires et p35) : 24 fiches, A 24 | B 24 | C 24 | D 24, 1 685 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 260 | B 1 260 | C 1 260 | D 1 260.
  - Unité 178 : A 8 | B 8 | C 8 | D 8 ; première réponse : D (la dernière de l'unité 177 était C).
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- Les 32 questions relues avec le choix désigné.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` : données de tout le site : 1 224 fiches de règles (plus les synthèses), 1 685 termes, erreurs 0, anomalies 0 ; rendu des 78 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
- Le faṣl sal-01-13 se termine au segment 59 (fin du squelette actuel). L'unité 179 traitera 55 à 59, puis la **fiche de synthèse du faṣl** (tableau et quiz de 5 à 10 questions), dans une nouvelle partie `sal-01-p36.js` (ajout au manifeste).
- Après la synthèse, il faudra étendre le squelette au faṣl suivant du Kitāb al-Ṣalāt (commande `SQUELETTE`).
- Le jalon de la fin du Kitāb al-Ṣalāt (rappel de l'étape 2, chargement par kitāb) n'est pas encore atteint.

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 178)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 54 ✓ (78 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.71 | glossaire-p3.js v1.92 | sal-01-p35.js v35.2 (≈ 193 Ko, figé)
Quiz : A 1 260 | B 1 260 | C 1 260 | D 1 260 ; dernière réponse : C
Anomalies : 1 206 ; prochain n° = 1207 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 179 = sal-01-13-55 à -59 et la synthèse du faṣl sal-01-13 (Mawāhib, t. 2, p. 132–134, Shamela 569/682–684 ; al-Dardīr, t. 1, p. 347–348, Shamela 21604/346–347), dans une nouvelle partie sal-01-p36.js
Textes attendus : aucun (lecture sur Shamela)
```
