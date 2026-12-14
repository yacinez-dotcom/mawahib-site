# Rapport de vérification — unité 170 (2026-12-14) : imāmat réprouvée (2) et places réprouvées dans la prière en groupe

**Unité :** fiches sal-01-13-05, -05b, -06, -07, -08, -09, -10, -11, dans une nouvelle partie `sal-01-p33.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 105–107 (Shamela 569, pages 655–657).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 330–331 (Shamela 21604, pages 329–330).
**Témoins :** al-Kharashī et al-ʿAdawī (91/382–383) ; al-Mawwāq (21611/600–602).
**Fichiers :**
- `data/lecons/sal/sal-01-p33.js` v33.0 (nouvelle partie, ≈ 46 Ko ; `sal-01-p32.js` est figé à ≈ 142 Ko) ;
- `data/manifeste.js` v1.69 (ajout de p33) ;
- `data/glossaire-p3.js` v1.84, avec 4 termes : أَغْلَف, مَجْهُولُ الْحَالِ, أَسَاطِين, أَبُو قُبَيْس ;
- inchangés : plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite170\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 59 fragments arabes cherchés, 58 trouvés dans les pages lues :
   - Mawāhib : 569/655–657 ;
   - sharḥ et ḥāshiya : 21604/329–330 ;
   - al-Kharashī et al-ʿAdawī : 91/382–383 ;
   - al-Mawwāq : 21611/600–602.

   Le fragment non trouvé, « وَإِمَامًا غَيْرَ رَاتِبٍ فِي الْفَرَائِضِ » (al-Dasūqī), est coupé par le changement de page (21604/329–330) : vérifié à la lecture.

   Correction faite avant livraison : la citation d'Ibn Rushd commence par « وَلَا » (« وَلَا يَبْلُغُ بِهِ مَبْلَغَ التَّفْسِيقِ »), conformément à l'imprimé.
2. **Attributions** : chaque citation a été cherchée séparément dans les six textes. Points particuliers :
   - 05 : « وَهُوَ ضَعِيفٌ » est d'al-ʿAdawī, sur l'avis d'Ibn al-Ḥājib.
   - 05 et 07 : « جَازَتْ قَوْلًا وَاحِدًا » est d'Ibn ʿAzm, cité par al-Ḥaṭṭāb.
   - 07 : « وَلَا عِبْرَةَ بِرَدِّ الْحَطَّابِ عَلَيْهِ » est de Ṭafā, cité par al-ʿAdawī.
3. **Statuts** :
   - **mashhūr** : 07 (al-Ḥaṭṭāb : « وَهَذَا هُوَ الْمَشْهُورُ وَهُوَ مَذْهَبُ الْمُدَوَّنَةِ »).
   - **rājiḥ** : 05 (le samāʿ d'Ibn al-Qāsim ; al-Dardīr : « وَالرَّاجِحُ كَرَاهَةُ إمَامَتِهِ مُطْلَقًا »).
   - **shādhdh** : 09 (la nullité devant l'imam ; al-Dasūqī : « وَهُوَ ضَعِيفٌ »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches. Deux fiches s'écartent du texte de Khalīl (alertes non bloquantes) :
     - 05 : réprouvé dans tous les cas, et non seulement pour l'imam attitré ;
     - 06 : selon les textes rapportés, on évite de suivre l'inconnu qui n'est pas attitré.
   - **Tarjīḥ d'al-Ḥaṭṭāb** :
     - 07 : la fête derrière l'esclave est réprouvée, sans répétition (« فَالصَّوَابُ مَا قَالَهُ اللَّخْمِيُّ ») ;
     - 11 : réprouvée et valide, tant qu'on peut suivre les gestes de l'imam.
   - **Hukm** : `makruh` pour les 8 fiches.
4. **Divergences notables** :
   - 05 : Khalīl et Ibn al-Ḥājib d'un côté, al-Dardīr et al-ʿAdawī de l'autre.
   - 06 : Khalīl et les textes rapportés.
   - 07 : la fête derrière l'esclave (Ibn Yūnus et Ṭafā / al-Ḥaṭṭāb et al-Dasūqī).
   - 08 : la raison de la réprobation ; al-Mabsūṭ.
   - 09 : la nullité (Ibn ʿAzm / al-Dasūqī / al-Kharashī).
   - 11 : réprobation, interdiction (Ibn Nājī) ou validité (ʿAbd al-Ḥaqq).
5. **Langue** :
   - Titres et matn identiques au plan (8 sur 8).
   - Termes : 4 nouveaux. Repris du glossaire tels quels : رَاتِب, عَدْل, إِمَامَة, سَفِينَة.
6. **Compréhension** :
   - 05 et 06 donnent d'abord l'avis retenu, puis la lettre de Khalīl.
   - 07 sépare les trois degrés (permis, réprouvé, interdit).

## Anomalies
Aucune nouvelle. Total : 1 191 ; prochain n° = 1192. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Contrôles techniques
- `node --check` : sal-01-p33.js v33.0, manifeste.js v1.69, glossaire-p3.js v1.84 : OK.
- `verif.js` (glossaires et p33) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 639 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 196 | B 1 196 | C 1 196 | D 1 196.
  - Première réponse de l'unité : A ; la dernière de l'unité 169 était D.
  - Aucune position répétée, jonctions comprises (p22 à p33) ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues. Avant livraison, deux erreurs de positions (doublon dans les fiches 07 et 10) ont été corrigées en réordonnant les choix.
- Recherche des fragments : 58 sur 59 ; le fragment manquant est coupé par le changement de page.
- `controle_site.py` (tout le site) : données 1 160 fiches de règles (plus les synthèses), 1 639 termes, erreurs 0, anomalies 0 ; rendu 1 185 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-14 (fin de l'unité 170)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 11 ✓ (14 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.69 | glossaire-p3.js v1.84 | sal-01-p33.js v33.0 (≈ 46 Ko)
Quiz : A 1 196 | B 1 196 | C 1 196 | D 1 196 ; dernière réponse : C
Anomalies : 1 191 ; prochain n° = 1192 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 171 = sal-01-13-12, -13, -14, -15, -15b, -16, -16b, -16c (Mawāhib, t. 2, p. 107–113, Shamela 569/657–663 ; al-Dardīr, t. 1, p. 331–333, Shamela 21604/330–332), à la suite dans sal-01-p33.js
Textes attendus : aucun (lecture sur Shamela)
```
