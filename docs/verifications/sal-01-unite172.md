# Rapport de vérification — unité 172 (2026-12-15) : imams qu'on peut suivre, place dans les rangs

**Unité :** fiches sal-01-13-17, -18, -19, -19b, -19c, -20, -21, -21b, à la suite dans `sal-01-p33.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 113–114 (Shamela 569, pages 663–664).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 333–334 (Shamela 21604, pages 332–333).
**Témoins :** al-Kharashī et al-ʿAdawī (91/385–387) ; al-Mawwāq (21611/606–608).
**Fichiers :**
- `data/lecons/sal/sal-01-p33.js` v33.2 (≈ 166 Ko : la partie est désormais figée, ouvrir `sal-01-p34.js` à l'unité 173) ;
- `data/glossaire-p3.js` v1.86, avec 4 termes : فُرُوع, أَلْثَغ, جُذَام, صَفّ ;
- inchangés : manifeste.js v1.69, plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite172\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8). Aucune nouvelle anomalie textuelle.

## Contrôles
1. **Traçabilité** : 149 fragments arabes cherchés, 148 trouvés dans les pages lues :
   - Mawāhib : 569/663–664 ;
   - sharḥ et ḥāshiya : 21604/332–333 ;
   - al-Kharashī et al-ʿAdawī : 91/385–387 ;
   - al-Mawwāq : 21611/606–608.

   Le fragment non trouvé, « ذَكَرٌ أَوْ أُنْثَى », appartient à la définition de صَبِيّ, reprise telle quelle du glossaire (citation d'al-Dardīr d'une page antérieure) : attendu.

   Correction faite avant livraison : à la fiche 18, la citation d'al-Ḥaṭṭāb sur al-Qarāfī s'arrête avant « مَذْهَبَهُ », que l'imprimé colle au « ص » suivant (« مَذْهَبَهُص »).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 17 : la réprobation de l'aveugle comme imam attitré est rapportée par Ibn Rushd sans nom (« مَنْ كَرِهَهُ ») : « avis rapporté sans attribution ».
   - 18 : al-Ḥaṭṭāb ouvre par « قَالَ فِي بَابِ السَّهْوِ » sans nommer l'ouvrage ; « زَادَ فِي الْأُمِّ » montre qu'il s'agit de la Mudawwana commentée par Ibn Nājī (alerte non bloquante). « شَيْخُنَا » est ici le maître d'Ibn Nājī, non al-ʿAdawī.
   - 21 : « وَالْمَشْهُورُ أَنَّهُ أَسَاءَ وَلَا إعَادَةَ عَلَيْهِ » est sans nom chez al-Mawwāq (alerte non bloquante).
3. **Statuts** :
   - **mashhūr** : 21 (al-Mawwāq : pas de répétition pour qui a laissé une place libre).
   - **rājiḥ** : 19 (la permission ; al-Dasūqī d'après Bannānī : « وَهَذَا يَدُلُّ عَلَى رُجْحَانِهِ »).
   - **qawl** : 17 (deux avis « وَقِيلَ » d'al-Dasūqī), 21 (riwāya de Wahb : « وَيُعِيدُ أَبَدًا »).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches (17 : « وَهَذَا هُوَ الْمُعْتَمَدُ », al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 21 (Khalīl vise le cas de nécessité ; sans nécessité, c'est réprouvé).
   - **Hukm** : `mubah` (17, 18, 19, 19b, 19c, 20, 21) ; `makruh` (21b).
4. **Divergences notables** (mentions de « ح » et de « خِلَافًا لِـ » des pages 332–333 relevées) :
   - 18 : « وَفِي ح عَنْ ابْنِ الْقَاسِمِ » (concordance) ; ce qui se juge selon l'école de l'imam (al-Dardīr, al-Dasūqī, Sanad, Ibn Nājī et al-Qarāfī, al-ʿAwfī).
   - 19 : réprouvé ou non (Khalīl / Ibn Rushd / Ibn ʿArafa / Ibn al-ʿArabī).
   - 19b : le lépreux qui gêne (écarté obligatoirement / « فَيَنْبَغِي ») ; celui qui a subi une peine (repentir exigé ou non).
   - 20 : « moins bien » (al-Dardīr, al-Dasūqī) ou réprouvé au départ (al-Kharashī, Ibn Rushd).
   - 21 : celui qui laisse une place libre (répétition ou non).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8).
   - Termes : 4 nouveaux. Repris du glossaire tels quels : رَاتِب, مُعِيد, مُتَنَفِّل, أَلْكَن, حَدّ, عِنِّين, صَبِيّ, فُرْجَة.
6. **Compréhension** :
   - 18 donne d'abord la permission, puis la règle des deux écoles (imam / suiveur).
   - 19b sépare la permission de base et l'obligation d'écarter le lépreux qui gêne.

## Contrôles techniques
- `node --check` : sal-01-p33.js v33.2, glossaire-p3.js v1.86 : OK.
- `verif.js` (glossaires et p33) : 24 fiches, A 24 | B 24 | C 24 | D 24, 1 646 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 212 | B 1 212 | C 1 212 | D 1 212.
  - Première réponse de l'unité : A ; la dernière de l'unité 171 était C.
  - Aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; chaque choix désigné est le bon.
- Termes des fiches identiques au glossaire (graphie, transcription, définition).
- `controle_site.py` : données de tout le site : 1 176 fiches de règles (plus les synthèses), 1 646 termes, erreurs 0, anomalies 0 ; rendu des 30 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-15 (fin de l'unité 172)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 21b ✓ (30 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.69 | glossaire-p3.js v1.86 | sal-01-p33.js v33.2 (≈ 166 Ko, figé)
Quiz : A 1 212 | B 1 212 | C 1 212 | D 1 212 ; dernière réponse : A
Anomalies : 1 191 ; prochain n° = 1192 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 173 = sal-01-13-22, -22b, -23, -24, -25, -26, -26b, -26c (Mawāhib, t. 2, p. 114–116, Shamela 569/664–666 ; al-Dardīr, t. 1, p. 334–336, Shamela 21604/333–335), dans une nouvelle partie sal-01-p34.js (manifeste v1.70)
Textes attendus : aucun (lecture sur Shamela)
```
