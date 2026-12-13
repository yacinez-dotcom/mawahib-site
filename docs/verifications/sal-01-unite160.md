# Rapport de vérification — unité 160 (2026-12-13) : le retardataire aux tarāwīḥ, le shafʿ et le witr

**Unité :** fiches sal-01-11-09b, -10, -10b, -11, -12, -13, -14, -14b, à la suite dans `sal-01-p29.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 71–73 (Shamela 569, pages 621–623 ; p. 628 lue pour le n° 1180).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 315–316 (Shamela 21604, pages 314–315).
**Témoins :** al-Kharashī et al-ʿAdawī (91/363–365) ; al-Mawwāq (21611/560–563) ; Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/351, 356–357) ; Mukhtaṣar seul (11355/50).
**Fichiers :** `data/lecons/sal/sal-01-p29.js` v29.1 (≈ 121 Ko) ; `data/glossaire-p3.js` v1.75 (7 termes : تَرْوِيحَة, الشَّفْع, الْإِخْلَاص, الْمُعَوِّذَتَانِ, اسْتِظْهَار, شَرْطُ كَمَالٍ, وَاصِل). Inchangés : manifeste.js v1.65, plan-p2.js v1.12, le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite160\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : les 8 anomalies nouvelles sont précisées ou corrigées ; les alertes en attente restent 8 (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 195 fragments arabes ; 194 trouvés dans les pages lues. Le 195e était une lecture proposée entre « » (« وَإِلَّا كُرِهَ ») : guillemets retirés avant livraison.
2. **Attributions** : chaque citation cherchée dans son texte. Points relevés :
   - 09b : al-Dardīr attribue le second avis à Ibn al-Qāsim ; al-Kharashī à Ibn al-Jallāb et Ibn al-Qāsim, et le premier à Saḥnūn et Ibn ʿAbd al-Ḥakam.
   - 10 : l'objection d'Ibn ʿArafa à al-Māzirī, à laquelle al-Ḥaṭṭāb répond sans la citer, est le ḥadīth d'Ubayy (16968/356).
   - 13 : les deux rakʿa après un long intervalle sont attribuées à Mālik (al-Ḥaṭṭāb) ou à Ibn al-Qāsim (al-Mawwāq) ; les deux attributions sont rapportées.
3. **Statuts** :
   - mashhūr : 12, Mālik ne refait pas le witr (ʿIyāḍ) ; 13, shafʿ pour le mérite (at-Tawḍīḥ), shafʿ pour la validité (al-Bājī), attache non requise (al-Burzulī).
   - rājiḥ : 11, ar-Risāla (« وَالْأَرْجَحُ ») ; 13, pas d'intention propre (« الظَّاهِرُ », « الْأَظْهَرِ », « الصَّحِيحُ ») ; 14b, Sanad (« وَالصَّحِيحُ »).
   - qawl : 10b, al-Māzirī, Ibn al-ʿArabī, Ibn ʿArafa ; 14, Ashhab ; 14b, Ashhab.
   - Les autres avis : `non_precise`.
   - Muʿtamad : confirmé pour 10, 10b (contre le matn), 11, 12, 13, 14, 14b ; non tranché pour 09b.
   - Tarjīḥ d'al-Ḥaṭṭāb, en 13 seulement : l'attache est recommandée, et al-Mudawwana (le mieux) se concilie avec le samāʿ d'Ashhab (ce qui suffit).
   - Hukm : `mandub` ; `makruh` pour 12 et 14b.
4. **Divergences notables** :
   - 10b : **divergence**, Khalīl (lire de son ḥizb) / al-Dardīr (« وَالرَّاجِحُ … وَلَوْ كَانَ لَهُ حِزْبٌ ») ; al-Dasūqī : « اسْتِظْهَارٌ لِلْمَازِرِيِّ مُخَالِفٌ لِلْمَذَاهِبِ ».
   - 11 : **divergence**, si l'on hésite à se réveiller : avancer (sens apparent du matn) / retarder (ar-Risāla, retenu).
   - 12 : **divergence** sur « وَجَازَ » (permis : al-Dardīr / recommandé : al-Kharashī) ; condition de l'intention nouvelle (Ibn ʿAbd as-Salām, Ibn Hārūn, at-Tawḍīḥ, al-Bunānī / ar-Rammāṣī, « مُحَشِّيَ تت »).
   - 13 : **divergence** sur le shafʿ, condition de perfection ou de validité (al-Bājī).
   - 14 : **divergence** sur le choix d'un imam qui enchaîne (al-Dasūqī : déconseillé / Karīm ad-Dīn : non) ; le retardataire derrière lui.
   - 14b : **divergence** sur le voyageur (al-Dardīr / Mālik par al-Mawwāq).
5. **Langue** : titres et matn identiques au plan (8 sur 8). Termes : 7 nouveaux ; repris du glossaire tels quels : مَسْبُوق, الْوِتْر, الْفَاتِحَة, حِزْب, قِيَامُ اللَّيْلِ, نَفْل, سَلَام, شَرْطُ صِحَّةٍ, مَأْمُوم, مُسَافِر.
6. **Compréhension** : 09b explique quelle rakʿa le retardataire rattrape ; 10b donne l'avis retenu et signale le matn ; 12 donne les deux conditions de la prière après le witr ; 14 sépare l'enchaînement (demandé) et le choix de l'imam (déconseillé).

## Anomalies n° 1174 à 1181

| N° | Fiche | Sujet | Lecture imprimée | Témoin | Résultat |
|---|---|---|---|---|---|
| 1174 | 09b (al-Mawwāq 560) | Vocalisation | « ابْنُ رُشْدٍ: أُولَاهَا » | 16968/351 : « ابن رشد أولاها قول سحنون » | **Précisé** : lu « أَوْلَاهَا », Ibn Rushd préfère l'avis de Saḥnūn |
| 1175 | 10 (569/621) | Commentaire | « لَمَّا ذَكَرَ الْمَازِرِيُّ مَا أَوْرَدَهُ ابْنُ عَرَفَةَ عَلَيْهِ » ; « غَيْرَهُمَا » | 16968/356 ; 21611/561 | **Précisé** : objection identifiée (ḥadīth d'Ubayy) ; « غَيْرَهُمَا » reste sans antécédent, non bloquant |
| 1176 | 12 | Matn | « مُقَدِّمٌ » (569/622 ; 21604/315) | 11355/50 et 91/364 : « مُقَدَّمٌ » | **Précisé** : leçon de Mawāhib gardée, même sens |
| 1177 | 12 (Dardīr 316) | Sharḥ | « وَالْإِكْرَاهُ » | 569/622 (Zarrūq) ; 91/364 | **Précisé** : lu « وإلا كره » ; non cité |
| 1178 | 13 | Matn | « ص » sans « عَنْهُ » | 21604/315 ; 11355/50 | **Corrigé** : ajouté (déjà au plan) |
| 1179 | 13 (569/623) | Attribution | « مَا فِي الْمُدَوَّنَةِ لِمَالِكٍ » | 21611/562 : « وَقَالَ ابْنُ الْقَاسِمِ » | **Précisé** : les deux attributions rapportées |
| 1180 | 13 (569/623) | Renvoi | « كَمَا تَقَدَّمَ التَّنْبِيهُ عَلَيْهِ » | 569/628 (t. 2, p. 78) | **Précisé** : la remarque est plus loin |
| 1181 | 14 (569/623) | Mot tombé | « يُقَالُ: شَخْصٌ وَيُصَلِّي الْوَتْرَ قَبْلَ الشَّفْعِ » | 91/365 : « صَلَّى شَفْعَهُ بَعْدَ وِتْرِهِ » | **Précisé** : sens clair |

Total : 1 181 ; prochain n° = 1182. Non résolus : inchangés (50, dont 8 alertes en attente : 1126, 1128, 1132, 1133, 1138, 1140, 1141, 1146).

## Contrôles techniques
- `node --check` : sal-01-p29.js v29.1, glossaire-p3.js v1.75 : OK.
- `verif.js` (glossaires et p29) : 16 fiches, A 16 | B 16 | C 16 | D 16, 1 606 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 1 121 | B 1 121 | C 1 121 | D 1 121 ; première réponse de l'unité A (fin 159 : C) ; aucune position répétée, jonctions comprises ; dernière réponse : D ; chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 194 sur 194 citations (après retrait des guillemets autour de la lecture proposée).
- `controle_site.py` (tout le site) : données 1 089 fiches de règles (plus les synthèses), 1 606 termes, erreurs 0, anomalies 0 ; rendu 1 112 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 160)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -10 ✓ | sal-01-11 : 24 fiches vérifiées sur 45 (01 à 14b)
Données : plan-p2.js v1.12 | manifeste.js v1.65 | glossaire-p3.js v1.75 | sal-01-p28.js v28.2 (figé) | sal-01-p29.js v29.1 (≈ 121 Ko)
Quiz : A 1 121 | B 1 121 | C 1 121 | D 1 121 ; dernière réponse : D
Anomalies : 1 181 ; prochain n° = 1182
Prochaine unité : 161 = sal-01-11-14c, -15, -16, -17, -18, -19, -20 (et -21 si la place le permet) ; Mawāhib, t. 2, p. 73–76 (Shamela 569/623–626) ; al-Dardīr, t. 1, p. 316–317 (Shamela 21604/315–316)
Textes attendus : aucun (lecture sur Shamela)
```
