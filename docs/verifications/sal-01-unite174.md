# Rapport de vérification — unité 174 (2026-12-15) : séparation, hauteur de l'imam et du suiveur, répétiteur, suivi depuis une maison

**Unité :** fiches sal-01-13-26d, -27, -28, -29, -30, -31, -32, -32b, à la suite dans `sal-01-p34.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 117–122 (Shamela 569, pages 667–672).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 336–338 (Shamela 21604, pages 335–337).
**Témoins :** al-Kharashī et al-ʿAdawī (91/390–391) ; al-Mawwāq (21611/611–615).
**Fichiers :**
- `data/lecons/sal/sal-01-p34.js` v34.1 (≈ 118 Ko) ;
- `data/glossaire-p3.js` v1.88, avec 4 termes : نَهْر, سَطْح, دُكَّان, كِبْر ;
- inchangés : manifeste.js v1.70, plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite174\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8). Une anomalie nouvelle, résolue (n° 1192, ci-dessous).

## Contrôles
1. **Traçabilité** : 137 fragments arabes cherchés, 136 trouvés dans les pages lues :
   - Mawāhib : 569/667–672 ;
   - sharḥ et ḥāshiya : 21604/335–337 ;
   - al-Kharashī et al-ʿAdawī : 91/390–391 ;
   - al-Mawwāq : 21611/611–615.

   Le fragment non trouvé est attendu : le matn de 32b (« أَوْ بِرُؤْيَةٍ وَإِنْ بِدَارٍ »), segment absent du « ص » et coupé de commentaire chez al-Dardīr.

   Corrections faites avant livraison (mots collés sur Shamela) : 29, le « ص » de 569/669 est collé à « الْحَدِيثُ » (cité hors des guillemets) ; 31, « وَظَاهِرُ » (et non « ظَاهِرُ ») ; 32b, « وَالْإِمَامُ بِمَسْجِدٍ » (« غَيْرِهِ » collé au mot suivant).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 27 : qui a réprouvé la terrasse, Mālik ou Ibn al-Qāsim ? Voir n° 1192.
   - 28 : la réprobation de Mālik et la répétition d'Ibn al-Qāsim sont rapportées d'après Sanad (al-Ṭirāz) cité par al-Ḥaṭṭāb ; l'avis d'interdiction est « قِيلَ », sans attribution (al-Dasūqī).
   - 29 : l'absence de divergence est d'Ibn Rushd ; Ibn Bashīr et Ibn Shās sont nommés par al-Ḥaṭṭāb, Ibn Bashīr aussi par al-Mawwāq.
   - 31 : l'avis « avec un groupe » est d'Ibn al-Jallāb et de certains compagnons, d'après al-Ṭirāz.
   - 32 : al-Shabībī et Ibn Qaddāḥ sont rapportés par al-Burzulī ; « وَالْمَشْهُورُ صِحَّتُهَا مُطْلَقًا » est d'al-Burzulī.
3. **Statuts** :
   - **mashhūr** : 32 (validité de la prière de celui qui suit le répétiteur, d'après al-Burzulī).
   - **qawl** : 28 (« وَقِيلَ بِالْمَنْعِ »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches : 28 (« أَيْ يُكْرَهُ عَلَى الْمُعْتَمَدِ »), 31 (« فَلَا مَنْعَ وَهُوَ الْمُعْتَمَدُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 27 (l'éloignement), 28 (réprobation seulement), 29 (Ibn Zarb « غَيْرُ ظَاهِرٍ »), 30 (exception tirée de « لَا عَكْسُهُ »), 31 (pas de différence ; hésitation superflue), 32 (sauf le répétiteur qui ne prie pas ou n'a pas ses ablutions).
   - **Hukm** : `mubah` (26d, 27, 30, 31, 32, 32b) ; `makruh` (28) ; `haram`, nature `mubtil` (29).
4. **Divergences notables** (mentions de « ح » et de « خِلَافًا لِـ » des pages 335–337 relevées) :
   - 27 : ce que vise « لَوْ » (al-Ḥaṭṭāb, al-Dasūqī / al-Kharashī).
   - 28 : réprouvé ou interdit (al-Dardīr, al-ʿAdawī / al-Kharashī).
   - 29 : leçons du texte de Khalīl ; l'orgueil sans élévation (al-Dasūqī et al-ʿAdawī : pas de texte).
   - 30 : l'exception porte-t-elle sur l'orgueil ? (« خِلَافًا لِلطِّخِّيخِيِّ » ; al-Misnāwī d'après al-Māzirī, approuvé par al-ʿAdawī).
   - 31 : al-Ḥaṭṭāb (pas de différence) / al-Dasūqī (« فَلَا مَنْعَ وَهُوَ الْمُعْتَمَدُ »).
   - 32 : le répétiteur sans les conditions de l'imam (« خِلَافًا لِلشَّافِعِيَّةِ » en tanbīh ; concordance d'al-ʿAdawī avec « وَاسْتَظْهَرَ الْحَطَّابُ »).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8). En 32, « مُسْمِعٌ » du « ص » gardé, al-Dardīr a « مُسَمِّعٌ » (alerte non bloquante).
   - Termes : 4 nouveaux. Repris du glossaire tels quels : شِبْر, ذِرَاع, تَرَدُّد, مُسَمِّع.
6. **Compréhension** :
   - 28, 29 et 30 se lisent ensemble : réprouvé sans orgueil, nul avec orgueil, permis pour une faible hauteur ou un besoin.
   - 32b donne les quatre façons de suivre l'imam.

## Anomalie n° 1192

| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1192 | 27 (569/667) | Mawāhib cite la Mudawwana : « ثُمَّ كَرِهَهُ ابْنُ الْقَاسِمِ وَبِأَوَّلِ قَوْلِهِ أَقُولُ », alors qu'al-Ḥaṭṭāb vient de dire « وَرَجَعَ مَالِكٌ إلَى كَرَاهَةِ ذَلِكَ » | al-Mawwāq (21611/612) : « ثُمَّ كَرِهَهُ وَأَخَذَ ابْنُ الْقَاسِمِ بِقَوْلِهِ الْأَوَّلِ » ; al-Dasūqī d'après Bannānī (21604/335) : « ثُمَّ كَرِهَ ذَلِكَ وَبِأَوَّلِ قَوْلَيْهِ أَقُولُ » | **Précisé** : c'est Mālik qui a réprouvé ; Ibn al-Qāsim suit le premier avis ; signalé dans la fiche, non bloquant |

Remarque (sans numéro, déjà relevée au plan de l'unité 169) : en 569/669, « ص (أَوْ إلَى فَقْدِ الْعِلَّةِ، وَهُوَ التَّكَبُّرُ) » continue la citation d'Ibn Shās ; ce n'est pas un segment de Khalīl (alerte dans la fiche 29).

Total : 1 192 ; prochain n° = 1193. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Contrôles techniques
- `node --check` : sal-01-p34.js v34.1, glossaire-p3.js v1.88 : OK.
- `verif.js` (glossaires et p34) : 16 fiches, A 16 | B 16 | C 16 | D 16, 1 656 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 228 | B 1 228 | C 1 228 | D 1 228.
  - Première réponse de l'unité : B ; la dernière de l'unité 173 était C.
  - Aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- Les 32 questions relues ; chaque choix désigné est le bon.
- Termes des fiches identiques au glossaire (graphie, transcription, définition).
- `controle_site.py` : données de tout le site : 1 192 fiches de règles (plus les synthèses), 1 656 termes, erreurs 0, anomalies 0 ; rendu des 46 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-15 (fin de l'unité 174)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 32b ✓ (46 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.70 | glossaire-p3.js v1.88 | sal-01-p34.js v34.1 (≈ 118 Ko)
Quiz : A 1 228 | B 1 228 | C 1 228 | D 1 228 ; dernière réponse : A
Anomalies : 1 192 ; prochain n° = 1193 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 175 = sal-01-13-33 et suivantes (Mawāhib, t. 2, à partir de la p. 122, Shamela 569/672 ; al-Dardīr, t. 1, à partir de la p. 338, Shamela 21604/337), à la suite dans sal-01-p34.js
Textes attendus : aucun (lecture sur Shamela)
```
