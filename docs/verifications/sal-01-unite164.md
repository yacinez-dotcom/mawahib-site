# Rapport de vérification — unité 164 (2026-12-13) : squelette du faṣl sal-01-12 (la prière en groupe) et premières fiches

**Unité :** squelette de sal-01-12 (36 segments) ; fiches sal-01-12-01, -02, -03, -04, -04b, -05, dans une nouvelle partie `sal-01-p31.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 81–87 (Shamela 569, pages 631–637) ; squelette : p. 81–99 (pages 631–649).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 319–321 (Shamela 21604, pages 318–320) ; squelette : p. 319–329 (pages 318–328).
**Témoins :** al-Kharashī et al-ʿAdawī (91/370–373) ; al-Mawwāq (21611/574–580) ; le Mukhtaṣar seul (11355/51).
**Fichiers :** `data/plan-p2.js` v1.13 ; `data/lecons/sal/sal-01-p31.js` v31.0 (nouvelle partie, ≈ 50 Ko) ; `data/manifeste.js` v1.67 (ajout de p31) ; `data/glossaire-p3.js` v1.78 (4 termes : صَلَاةُ الْجَمَاعَةِ, تَفَاضُل, إِدْرَاكُ الرَّكْعَةِ, الْمَسَاجِدُ الثَّلَاثَةُ). Inchangés : plan.js v2.09 (figé), sal-01-p30.js v30.2 (figé à ≈ 144 Ko), le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite164\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Squelette de sal-01-12
`plan.js` (figé) coupe le faṣl de Khalīl en deux : sal-01-12 (p. 81–99, 27 lemmes du « ص ») et sal-01-13 (p. 103–134). Le squelette suit cette coupe : sal-01-12 s'arrête avant « وَأَعَادَ بِوَقْتٍ فِي كَحَرُورِيٍّ » (al-Dardīr, t. 1, p. 329), qui ouvrira sal-01-13.

36 segments : les 27 lemmes du « ص » et 9 segments qui n'y sont pas, d'après le Mukhtaṣar seul et al-Dardīr (04b, 06b, 07b, 08b, 14b, 14c, 15b, 16b, 25b). Al-Ḥaṭṭāb ne commente pas ces mots ; vérifié pour 04b, 16b et 25b dans les pages 633–649.
- 07 : le « ص » ne donne que « وَإِلَّا شَفَعَ » ; le début vient d'al-Dardīr.
- 15 : le « ص » ne donne que « وَإِلَّا لَزِمَتْهُ » ; la fin vient d'al-Dardīr.

## Contrôles
1. **Traçabilité** : 114 fragments arabes, tous trouvés dans les pages lues (569/631–637 ; sharḥ et ḥāshiya 21604/318–321 ; al-Kharashī et al-ʿAdawī 91/370–373 ; al-Mawwāq 21611/574–580 ; 11355/51). Deux citations ont été écourtées avant d'être écrites, parce que l'imprimé y colle deux mots :
   - 02 : « الذَّخِيرَةِص » ;
   - 04 : « مُنْفَرِدٌوَلَوْ ».
2. **Attributions** : chaque citation a été cherchée séparément dans Mawāhib, le sharḥ, la ḥāshiya, al-Kharashī, al-ʿAdawī, al-Mawwāq et le Mukhtaṣar seul ; chaque citation est rattachée au bon témoin.
   - 01 : « وَهَذَا أَقْرَبُ لِلتَّحْقِيقِ » est d'al-Ubbī, par al-Dasūqī.
   - 04 : « عِنْدِي: أَنَّهُ لَا يَفْعَلُ » est d'Ibn ʿArafa, par al-Mashadhdhālī.
   - 05 : la parole d'Ibn ʿUmar est citée par Ibn Rushd, dans al-Ḥaṭṭāb. Le compagnon de l'école désigné dans al-Ṭirāz est Sanad (« قَوْلَ الْقَاضِي سَنَدٍ »).
   - 04b : chez al-Mawwāq, « أَبُو الْحَسَنِ الْقَابِسِيُّ التُّونُسِيُّ » peut désigner al-Qābisī seul, ou al-Qābisī et al-Tūnisī. Une alerte non bloquante le signale.
3. **Statuts** :
   - mashhūr :
     - 02 : « الْمَشْهُورُ أَنَّهَا لَا تَتَفَاضَلُ » (Ibn ʿArafa, par al-Mawwāq) ;
     - 05 : le tafwīḍ, « هَذَا هُوَ الْمَشْهُورُ مِنْ الْأَرْبَعَةِ الْأَقْوَالِ » (Ibn al-Fākihānī).
   - qawl :
     - 01 : obligation collective, recommandation, voie d'Ibn Rushd, et les avis hors de l'école ;
     - 02 : Ibn Ḥabīb ;
     - 03 : Ibn Yūnus, Ibn Rushd et al-Ṣiqillī ; al-Ḥafīd ;
     - 04 : Sanad et al-Lakhmī ; al-Mashadhdhālī ; Ibn ʿArafa ; Abū Zayd ;
     - 04b : la riwāya de Mālik ;
     - 05 : les autres intentions ; Ashhab.
   - `non_precise` :
     - 01 : la majorité des shaykhs (« أَكْثَرُ الشُّيُوخِ ») ;
     - 03 : la définition de la rakʿa et Ibn ʿArafa ;
     - 04 : « الْمَذْهَبُ », qui n'est ni mashhūr ni rājiḥ dans le texte ;
     - 04b : Abū Bakr ibn ʿAbd al-Raḥmān et Abū ʿImrān ;
     - 05 : Ibn al-Qāsim et Mālik.
   - Muʿtamad : confirmé pour les six fiches par al-Dardīr et al-Dasūqī.
   - Tarjīḥ d'al-Ḥaṭṭāb :
     - 01 : « بِفَرْضٍ » n'écarte pas les sunan (« وَأَمَّا السُّنَنُ فَغَيْرُ ظَاهِرٍ ») ;
     - 02 : il écarte l'explication d'al-Bisāṭī ;
     - 03 : conciliation proposée sans trancher (« وَيُمْكِنُ أَنْ يُقَالَ ») ;
     - 04 : la répétition est liée au temps, et la répétition dans les trois mosquées est le texte de Mālik.
   - Hukm :
     - `sunna` : 01, 02, 03 ; pour 02, le passage ne donne pas de degré, la conduite à tenir est retenue ;
     - `mandub` : 04, 04b ;
     - `wajib` : 05 (refaire comme suiveur) ; le passage ne donne pas de degré, la conduite à tenir est retenue, car les suiveurs d'un imam qui refait sa prière doivent la refaire.
4. **Divergences notables** :
   - 01 : **divergence** sur le groupe dans les fêtes, l'éclipse et la demande de pluie. Al-Dardīr le dit recommandé, al-Ḥaṭṭāb sunna ; al-Dasūqī, d'après Bannānī, donne raison à al-Ḥaṭṭāb.
   - 03 : **divergence** sur ce qui donne le mérite du groupe : un moment avant la salutation (Ibn Yūnus, Ibn Rushd, al-Ṣiqillī) ou une rakʿa (Khalīl, al-Dardīr). La restriction d'al-Ḥafīd est jugée contraire aux récits de l'école (al-Laqānī, par al-Dasūqī).
   - 04 : **divergence** sur celui qui a prié en groupe ailleurs : refait-il sa prière dans l'une des trois mosquées ? Non pour Sanad et al-Lakhmī ; oui pour al-Ḥaṭṭāb, Ibn ʿArafa et al-Dasūqī.
   - 04b : **divergence** sur celui qui a prié avec sa femme. Khalīl et Abū ʿImrān : il ne refait pas ; une riwāya de Mālik, suivie par al-Qābisī : il peut refaire.
   - 05 : **divergence** entre Ashhab et Ibn al-Qāsim sur la prière qui compte ; Bannānī conteste ʿAbq (par al-Dasūqī).
5. **Langue** : titres et matn identiques au plan (6 sur 6). Termes : 4 nouveaux, vocalisés et transcrits. Repris du glossaire tels quels : سُنَّةٌ مُؤَكَّدَة, فَرْضُ الْكِفَايَةِ, صَلَاةُ الْجُمُعَةِ, فَضْلُ الْجَمَاعَةِ, رَكْعَة, فَذّ, مُعِيد, تَفْوِيض, مَأْمُوم.
6. **Compréhension** :
   - 01 dit que la prière faite seul reste valide et met le vendredi à part.
   - 03 dit que le retardataire rejoint quand même l'imam.
   - 04 donne la limite de temps et l'exception des trois mosquées.
   - 05 dit pourquoi on ne dirige pas la prière qu'on refait.

## Anomalie (n° 1187)
| N° | Où | Constat | Résultat |
|---|---|---|---|
| 1187 | 569/631–649 ; 21604/318–328 ; 91/370–380 ; 11355/51 ; 21611/577 | Squelette de sal-01-12 : le « ص » diffère des autres témoins. 01 « غَيْرِ » / « غَيْرَ » (al-Dardīr). 04b « لَا امْرَأَةٍ » / « إلا امرأة » (Mukhtaṣar seul). 10 « وَالْإِمَامُ الرَّاتِبُ » / « وَالْإِمَامِ الرَّاتِبِ » (al-Dardīr). 22 « أَوْ عَلِمَ » (« ص », al-Kharashī) / « عِلْمِ » (al-Dardīr : « بِعَاجِزٍ عَنْ عِلْمِ »). 25 « قَارِئًا » / « قَارِئٌ » / « قَارِئٍ ». 26 « تَجْزِ » / « تَجُزْ » (al-Dardīr, al-Kharashī). Al-Mawwāq porte « لِمَنْ يُحَصِّلُهُ », sans « لَمْ ». En 569/669, un faux « ص » (« أَوْ إلَى فَقْدِ الْعِلَّةِ… ») est un morceau du commentaire. | **Précisé**. Les lectures sont notées dans plan-p2.js. 22 et 26 suivent al-Dardīr, que le commentaire d'al-Ḥaṭṭāb confirme : il parle de l'ignorance de l'imam (22) et de la permission (« جَوَازُهُ », 26). Le faux « ص » sera écarté au squelette de sal-01-13 ; le compte de 59 segments de plan.js l'inclut. |

Total : 1 187 ; prochain n° = 1188. Non résolus : 46 (dont 4 alertes en attente : 1132, 1146, 1182, 1184).

## Contrôles techniques
- `node --check` : sal-01-p31.js v31.0, plan-p2.js v1.13, manifeste.js v1.67, glossaire-p3.js v1.78 : OK.
- `verif.js` (glossaires et p31) : 6 fiches, A 6 | B 6 | C 6 | D 6, 1 618 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 150 | B 1 150 | C 1 150 | D 1 150.
  - Première réponse de l'unité : A ; la dernière de l'unité 163 était B.
  - Aucune position répétée, jonctions comprises (p22 à p31) ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 24 questions relues ; aucune erreur.
- Recherche des fragments : 114 sur 114.
- `controle_site.py` (tout le site) : données 1 116 fiches de règles (plus les synthèses), 1 618 termes, erreurs 0, anomalies 0 ; rendu 1 140 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie` ; squelette de sal-01-12 en place (36 segments).

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 164)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -11 ✓ | sal-01-12 : squelette (36 segments) ; 01 à 05 ✓ (6 fiches)
Données : plan-p2.js v1.13 | manifeste.js v1.67 | glossaire-p3.js v1.78 | sal-01-p31.js v31.0 (≈ 50 Ko)
Quiz : A 1 150 | B 1 150 | C 1 150 | D 1 150 ; dernière réponse : C
Anomalies : 1 187 ; prochain n° = 1188 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 165 = sal-01-12-06, -06b, -07, -07b, -08, -08b, -09, -10 (Mawāhib, t. 2, p. 87–88, Shamela 569/637–638 ; al-Dardīr, t. 1, p. 321–323, Shamela 21604/320–322), à la suite dans sal-01-p31.js
Textes attendus : aucun (lecture sur Shamela)
```
