# Rapport de vérification — unité 168 (2026-12-14) : les imams derrière qui la prière est nulle (2), fin du faṣl sal-01-12

**Unité :** fiches sal-01-12-23, -24, -25, -25b, -26, -27 et fiche de synthèse sal-01-12-syn, à la suite dans `sal-01-p32.js`.
**Correction :** fiche sal-01-12-21 (unité 167), n° 1190.
**Source :** Mawāhib al-Jalīl, t. 2, p. 97–103 (Shamela 569, pages 647–653).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 327–329 (Shamela 21604, pages 326–328).
**Témoins :** al-Kharashī et al-ʿAdawī (91/378–380) ; al-Mawwāq (21611/594–597).
**Fichiers :**
- `data/lecons/sal/sal-01-p32.js` v32.1 (≈ 104 Ko) ;
- `data/glossaire-p3.js` v1.82, avec 6 termes : مُومِئ, قِرَاءَةٌ شَاذَّةٌ, رَسْمُ الْمُصْحَفِ, مُبَعَّض, لَاحِن, أَلْكَن ;
- inchangés : plan-p2.js v1.14, manifeste.js v1.68, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite168\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 102 fragments arabes cherchés (fiches de l'unité et fiche 21 corrigée). 101 ont été trouvés dans les pages lues :
   - Mawāhib : 569/646–653 ;
   - sharḥ et ḥāshiya : 21604/325–328 ;
   - al-Kharashī et al-ʿAdawī : 91/377–380 ;
   - al-Mawwāq : 21611/593–597.

   Le seul fragment absent, « ذَكَرٌ أَوْ أُنْثَى », appartient à la définition de صَبِيّ, reprise telle quelle du glossaire : il ne vient pas de ces pages.
2. **Attributions** : chaque citation a été cherchée séparément dans Mawāhib, le sharḥ, la ḥāshiya, al-Kharashī, al-ʿAdawī et al-Mawwāq. Points particuliers :
   - 24 : « وَفِيهِ نَظَرٌ » est de Khalīl dans at-Tawḍīḥ, en réponse à Ibn ʿAbd al-Salām.
   - 25 : la différence avec l'illettré est d'al-Kharashī, d'après al-Ujhūrī.
   - 27 : le résumé des cas (faute voulue, oubli, défaut naturel, ignorance) est d'al-Dasūqī, d'après al-Misnāwī par Bannānī.
3. **Statuts** :
   - **mashhūr** :
     - 23 : le samāʿ de Mūsā b. Muʿāwiya (al-Dasūqī).
     - 26 : al-Ḥaṭṭāb (« هَذَا هُوَ الْمَشْهُورُ »).
     - 27 : les deux avis cités par Khalīl (al-Ḥaṭṭāb : « أَيْ قَوْلَيْنِ مَشْهُورَيْنِ »).
   - **rājiḥ** (27) :
     - Ibn Rushd : « وَهُوَ الصَّحِيحُ مِنْ الْأَقْوَالِ » ;
     - al-Lakhmī : al-Dardīr dit « وَهُوَ الْأَظْهَرُ ».
   - **shādhdh** (27) : l'avis qui permet de le prendre pour imam au départ (al-Ḥaṭṭāb : « ضَعِيفٌ شَاذٌّ »).
   - **qawl** : les autres avis nommés. **`non_precise`** : le reste.
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches.
     - 27 : l'avis retenu (la prière est valide) n'est aucun des deux avis cités par Khalīl ; la règle pratique donne l'avis retenu.
   - **Tarjīḥ d'al-Ḥaṭṭāb** (27) :
     - pour la faute de lecture, l'avis d'Ibn Rushd et d'al-Lakhmī : la prière est valide (« وَأَرْجَحُهَا وَاَللَّهُ أَعْلَمُ ») ;
     - pour la confusion du ḍād et du ẓāʾ : « لَكِنَّ الْقَوْلَ بِالصِّحَّةِ هُنَا أَقْوَى ».
   - **Hukm** :
     - `mubah` : 23, d'après « فَجَائِزٌ ».
     - `fard`, nature `shart` : 24, 25 et 25b. Le passage ne donne pas de degré ; une alerte le signale.
     - `haram` : 26, pour « وَإِنْ لَمْ تَجُزْ » (non permise au départ). Une alerte signale le choix.
     - `makruh` : 27, d'après Ibn Rushd et al-Dasūqī. Une alerte le signale.
4. **Divergences notables** :
   - 23 :
     - le vieillard courbé ;
     - celui qui prie par gestes derrière son pareil (nul selon le mashhūr ; al-Kharashī l'admet).
   - 24 :
     - le lecteur qui arrive pendant la prière (al-Dasūqī : on interrompt si le temps le permet ; al-Kharashī : on n'interrompt pas) ;
     - « اتِّفَاقًا » ou « عَلَى الْأَصَحِّ » quand il n'y a pas de lecteur.
   - 25b :
     - la prière de fête derrière un esclave (Ibn al-Qāsim : à refaire ; al-Kharashī : valide mais réprouvée) ;
     - l'enfant dans l'obligatoire (Abū Muṣʿab).
   - 26 : l'enfant imam dans le surérogatoire (pratique d'Ifrīqiya).
   - 27 :
     - la place de la confusion du ḍād et du ẓāʾ (al-Dardīr / al-Dasūqī, d'après Ibn ʿĀshir et Bannānī) ;
     - la portée du désaccord (al-Kharashī / al-Dardīr et al-Dasūqī).
5. **Langue** :
   - Titres et matn identiques au plan (6 sur 6).
   - 26 : « تَجُزْ » est confirmé par al-Dardīr (« بِفَتْحِ الْمُثَنَّاةِ الْفَوْقِيَّةِ »), lecture déjà notée (n° 1187).
   - Termes : 6 nouveaux. Repris du glossaire tels quels : إِيمَاء, أُمِّيّ, صَبِيّ, مُتَنَفِّل, نَافِلَة.
6. **Compréhension** :
   - 27 donne d'abord l'avis retenu, puis le cas de la faute voulue.
   - 25b sépare le cas de l'esclave et celui de l'enfant.

## Anomalie (n° 1190)
| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1190 | 21 (unité 167) | La fiche ne donnait, pour le vieillard courbé, que l'avis d'al-Burzulī (imāmat réprouvée). Elle en faisait une erreur fréquente et une question de quiz. Or al-Dasūqī (21604/327, p. 328), sur un passage d'al-Dardīr lu dans cette unité, en fait le muʿtamad que la prière derrière lui ne vaut pas (fatwa d'al-ʿAbdūsī ; « وَهُوَ الْمُعْتَمَدُ كَمَا قَالَ شَيْخُنَا الْعَدَوِيُّ »). Ibn ʿArafa et al-Qūrī la jugent valide. | **Corrigé** : divergence réécrite, muʿtamad complété, erreur fréquente et question 4 remplacées (la bonne réponse reste en B), croisement porté à p. 327–328. La fiche 23 donne tous les avis. |

Total : 1 190 ; prochain n° = 1191. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Fiche de synthèse sal-01-12-syn
8 questions sur tout le faṣl, dont 2 mises en situation. Les questions renvoient aux fiches 01, 03, 06b et 15, 08, 11, 12, 20 et 27. Elles sont réparties ainsi : 2 réponses en A, 2 en B, 2 en C, 2 en D.

## Contrôles techniques
- `node --check` : sal-01-p32.js v32.1, glossaire-p3.js v1.82 : OK.
- `verif.js` (glossaires et p32) : 15 fiches, A 16 | B 16 | C 16 | D 16, 1 630 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 182 | B 1 182 | C 1 182 | D 1 182.
  - Première réponse de l'unité : A ; la dernière de la fiche 22 était B.
  - Aucune position répétée, jonctions comprises (p22 à p32) ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 101 sur 102 (le fragment manquant vient du glossaire).
- `controle_site.py` (tout le site) : données 1 146 fiches de règles (plus les synthèses), 1 630 termes, erreurs 0, anomalies 0 ; rendu 1 171 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie` et la synthèse ; la fiche 21 reste `verifie` après correction. Le faṣl sal-01-12 est complet : 36 fiches et 1 synthèse.

## ÉTAT DU PROJET — 2026-12-14 (fin de l'unité 168)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ (sal-01-12 : 36 fiches et synthèse)
Données : plan-p2.js v1.14 | manifeste.js v1.68 | glossaire-p3.js v1.82 | sal-01-p32.js v32.1 (≈ 104 Ko)
Quiz : A 1 182 | B 1 182 | C 1 182 | D 1 182 ; dernière réponse : D
Anomalies : 1 190 ; prochain n° = 1191 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 169 = squelette du faṣl sal-01-13 (« مَنْ تُكْرَهُ إمَامَتُهُ » ; Mawāhib, t. 2, p. 103–134, Shamela 569/653–684 ; 59 segments selon plan.js, à commencer par « وَأَعَادَ بِوَقْتٍ فِي كَحَرُورِيٍّ », absent du « ص ») et premières fiches
Textes attendus : aucun (lecture sur Shamela)
```
