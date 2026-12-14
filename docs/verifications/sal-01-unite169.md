# Rapport de vérification — unité 169 (2026-12-14) : squelette du faṣl sal-01-13 et premières fiches (imāmat réprouvée)

**Unité :**
- squelette du faṣl sal-01-13 (« مَنْ تُكْرَهُ إمَامَتُهُ », suite de la prière en groupe) : 83 segments ;
- fiches sal-01-13-01, -02, -02b, -03, -04, -04b, à la suite dans `sal-01-p32.js`.

**Sources :**
- Mawāhib al-Jalīl, t. 2, p. 103–134 (Shamela 569, pages 653–684) pour le squelette ; p. 103–105 pour les fiches ;
- Mukhtaṣar seul : Shamela 11355, pages 51–53.

**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 329–349 (Shamela 21604, pages 328–348) ; p. 329–330 pour les fiches.
**Témoins :** al-Kharashī et al-ʿAdawī (91/380–382) ; al-Mawwāq (21611/597–600).
**Fichiers :**
- `data/plan-p2.js` v1.15 (faṣl sal-01-13) ;
- `data/lecons/sal/sal-01-p32.js` v32.2 (≈ 142 Ko) ;
- `data/glossaire-p3.js` v1.83, avec 5 termes : حَرُورِيّ, أَشَلّ, أَعْرَابِيّ, قُرُوح, مَأْبُون ;
- inchangés : manifeste.js v1.68, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite169\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Squelette sal-01-13
- **Composition :** 83 segments :
  - 58 lemmes du « ص » de Mawāhib (p. 103–134). Le « ص » de 569/669 (« أَوْ إلَى فَقْدِ الْعِلَّةِ ») est une citation, non un lemme.
  - 25 segments absents du « ص », pris dans le matn d'al-Dardīr (t. 1, p. 329–349) et contrôlés sur le Mukhtaṣar seul (11355/51–53).
- **Début et fin :**
  - Le faṣl commence par « وَأَعَادَ بِوَقْتٍ فِي كَحَرُورِيٍّ ». Al-Ḥaṭṭāb ne le commente pas : son « ص » suivant est « فَصْلٌ وَكُرِهَ أَقْطَعُ وَأَشَلُّ ».
  - Il s'arrête avant « فَصْلٌ نُدِبَ لِإِمَامٍ خَشِيَ … اسْتِخْلَافٌ » (sal-01-14).
- **Segments complétés** quand le « ص » n'en donne qu'une partie : 03, 16, 33, 39, 44, 45, 51.
- **Contrôle :** chaque `titre_ar` a été cherché tel quel dans Mawāhib, dans le matn d'al-Dardīr et dans le Mukhtaṣar seul. 76 sur 83 y figurent mot pour mot. Les 7 autres s'expliquent :
  - variantes d'écriture du Mukhtaṣar seul : 05b « زنى », 16 « واخرجوا », 45 « سيقه » ;
  - segments complétés ou formés de deux témoins : 44, 45 ;
  - textes coupés par les notes de bas de page : 19b, 47b ;
  - 47c, où le Mukhtaṣar seul n'a qu'un « بخلق ».

## Anomalie (n° 1191)
| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1191 | sal-01-13-24, -25, -44, -54 | Le « ص » de Mawāhib diffère d'al-Dardīr et du Mukhtaṣar seul en quatre endroits. Voir le détail sous le tableau. | **Précisé** : chaque variante est notée en commentaire du plan ; les fiches à venir les exposeront. |

Détail des quatre variantes :
- **24 :** le « ص » porte « إنْ حَصَبٌ ». Al-Dardīr lit « إنْ حُصِبَ » (« أَيْ فُرِشَ بِالْحَصْبَاءِ ») ; le commentaire d'al-Ḥaṭṭāb va dans ce sens (« إنْ كَانَ الْمَسْجِدِ مُحَصَّبًا »). Le plan retient la lecture d'al-Dardīr.
- **25 :** le « ص » porte « ثُمَّ قُدَّامَهُ، ثُمَّ يَمِينَهُ », et al-Ḥaṭṭāb commente cette leçon. Al-Dardīr et le Mukhtaṣar seul ont « ثُمَّ قَدَمِهِ ثُمَّ يَمِينَهُ ثُمَّ أَمَامَهُ ». Le plan suit le « ص ».
- **44 :** le « ص » porte « لَا الْمُسَاوَقَةُ » ; al-Dardīr et le Mukhtaṣar seul ont « إلَّا ».
- **54 :** le « ص » porte « لِآخَرِ ». Al-Dardīr a « لِآخِرِ », retenu.

Total : 1 191 ; prochain n° = 1192. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Contrôles des fiches
1. **Traçabilité** : 69 fragments arabes, tous trouvés dans les pages lues :
   - Mawāhib : 569/653–655 ;
   - sharḥ et ḥāshiya : 21604/328–330 ;
   - al-Kharashī et al-ʿAdawī : 91/380–382 ;
   - al-Mawwāq : 21611/597–600 ;
   - Mukhtaṣar seul : 11355/51.

   Corrections faites avant livraison :
   - Deux citations s'arrêtaient sur « هَذَا هُوَ التَّحْقِيقُ ». Le mot est collé au suivant dans l'imprimé (« التَّحْقِيقُوَلَمَّا ») : je l'ai rendu en français.
   - La citation de la fiche 02b a été prise dans le Mukhtaṣar seul.
2. **Attributions** :
   - 02b : « إنْ أَمَّ أَجْزَأَهُمْ » est d'Ibn Abī Zayd (« الشَّيْخُ »), cité par al-Mawwāq.
   - 03 : la discussion sur la portée de l'excuse est d'al-ʿAdawī ; l'objection est de Ṭafā (« مُحَشِّي تت »).
   - 04 : la correction d'al-Kharashī est d'al-ʿAdawī (« هَذَا غَيْرُ مُنَاسِبٍ »).
3. **Statuts** :
   - **mashhūr** : 03 (al-Ḥaṭṭāb ; al-Dasūqī).
   - **rājiḥ** :
     - 01 : Ibn Yūnus, « فَالصَّوَابُ ».
     - 02 : la riwāya d'Ibn Nāfiʿ, retenue par la majorité.
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 6 fiches.
     - 01 : prier derrière lui est interdit (al-Dasūqī : « وَالْأَوَّلُ هُوَ الْمُعْتَمَدُ »).
     - 02 : l'avis retenu s'écarte du texte de Khalīl : pas de réprobation (al-Dardīr : « وَالْمُعْتَمَدُ عَدَمُ الْكَرَاهَةِ مُطْلَقًا »). La règle pratique donne l'avis retenu (alerte non bloquante).
   - **Hukm** :
     - `haram` : 01 (pour le fait de prier derrière lui) ;
     - `mubah` : 02 ;
     - `makruh` : 02b, 03, 04 et 04b. Pour la 04, c'est interdit si tous, la plupart ou les gens de mérite rejettent l'imam.
4. **Divergences notables** :
   - 01 : Mālik s'abstient, Ibn al-Qāsim fait refaire dans le temps, Ibn Yūnus juge que la prière suffit.
   - 02 : Khalīl suit Ibn Wahb, contre l'avis retenu.
   - 02b : la raison de la réprobation diffère selon les auteurs.
   - 03 : portée de l'excuse (al-ʿAdawī / Ṭafā).
   - 04 : al-Kharashī, corrigé par al-ʿAdawī.
   - 04b :
     - le voyage (al-Dardīr et Ibn al-Ḥājib / al-Kharashī) ;
     - le sens de maʾbūn.
5. **Langue** :
   - Titres et matn identiques au plan (6 sur 6).
   - Termes : 5 nouveaux. Repris du glossaire tels quels : بِدْعَة, الْوَقْتُ الِاخْتِيَارِيُّ, أَقْطَع, سَلَس, مُسْتَنْكِح, إِمَامَة, خَصِيّ, رَاتِب.
6. **Compréhension** :
   - 02 donne d'abord l'avis retenu, puis celui de Khalīl.
   - 04 distingue les deux degrés, réprouvé et interdit.
   - 04b définit le maʾbūn avec retenue, d'après al-Dardīr.

## Contrôles techniques
- `node --check` : plan-p2.js v1.15, sal-01-p32.js v32.2, glossaire-p3.js v1.83 : OK.
- `verif.js` (glossaires et p32) : 21 fiches, A 22 | B 22 | C 22 | D 22, 1 635 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 188 | B 1 188 | C 1 188 | D 1 188.
  - Première réponse de l'unité : B ; la dernière de la synthèse sal-01-12-syn était D.
  - Aucune position répétée, jonctions comprises (p22 à p32) ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 24 questions relues. Une erreur a été corrigée avant livraison : la bonne réponse de la question 3 de la fiche 02 ne correspondait pas au texte.
- Recherche des fragments : 69 sur 69.
- `controle_site.py` (tout le site) : données 1 152 fiches de règles (plus les synthèses), 1 635 termes, erreurs 0, anomalies 0 ; rendu 1 177 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0. Le plan à 83 nouveaux segments se charge sans erreur.

## Verdict
6 fiches `verifie`. Le squelette de sal-01-13 est en place (83 segments).

## ÉTAT DU PROJET — 2026-12-14 (fin de l'unité 169)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 04b ✓ (6 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.68 | glossaire-p3.js v1.83 | sal-01-p32.js v32.2 (≈ 142 Ko)
Quiz : A 1 188 | B 1 188 | C 1 188 | D 1 188 ; dernière réponse : D
Anomalies : 1 191 ; prochain n° = 1192 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 170 = sal-01-13-05, -05b, -06, -07, -08, -09, -10, -11 (Mawāhib, t. 2, p. 105–107, Shamela 569/655–657 ; al-Dardīr, t. 1, p. 330–331, Shamela 21604/329–330) ; sal-01-p32.js approche 200 Ko : nouvelle partie p33 à prévoir
Textes attendus : aucun (lecture sur Shamela)
```
