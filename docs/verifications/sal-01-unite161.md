# Rapport de vérification — unité 161 (2026-12-13) : fin des surérogatoires déconseillées, rang et temps du witr

**Unité :** fiches sal-01-11-14c, -15, -16, -17, -18, -19, -20, -21, dans une nouvelle partie `sal-01-p30.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 73–76 (Shamela 569, pages 623–626).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 316–317 (Shamela 21604, pages 315–316).
**Témoins :** al-Kharashī et al-ʿAdawī (91/365–367) ; al-Mawwāq (21611/563–567) ; Mukhtaṣar seul (11355/50).
**Fichiers :** `data/lecons/sal/sal-01-p30.js` v30.0 (nouveau, ≈ 66 Ko ; `sal-01-p29.js` v29.1 figé à ≈ 121 Ko, car l'ajout l'aurait porté à ≈ 185 Ko) ; `data/manifeste.js` v1.66 (charge sal-01-p30.js) ; `data/glossaire-p3.js` v1.76 (6 termes : ضِجْعَة, اسْتِنَان, كُسُوفُ الشَّمْسِ, اسْتِسْقَاء, فِسْق, لَغْو). Inchangés : plan-p2.js v1.12, le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite161\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 2 alertes nouvelles non résolues (n° 1182, 1184), non bloquantes ; alertes en attente : 10 (seuil : plus de 8). **L'audit est donc dû à la prochaine unité**, ou à la fin du faṣl sal-01-11 (unité 163), selon ce qui vient d'abord : à proposer au début de l'unité 162.

## Contrôles
1. **Traçabilité** : 185 fragments arabes ; 185 trouvés dans les pages lues (569/623–626 ; sharḥ et ḥāshiya 21604/315–316 ; al-Kharashī et al-ʿAdawī 91/365–367 ; al-Mawwāq 21611/563–567 ; 11355/50). Corrections avant livraison :
   - les citations d'al-Dardīr commencent après le « و » du matn qu'il met à part (« كُرِهَ … ») ;
   - « فَلَا كَرَاهَةَ » (16) retiré : coupé par la ḥāshiya entre deux pages ;
   - l'objection d'az-Zarkashī (15) reformulée : « اسْتِحْسَانٌ » vise l'avis de Mālik.
2. **Attributions** :
   - 16 : Ibn Bashīr, cité par al-Ḥaṭṭāb (d'après adh-Dhakhīra) et par al-Kharashī.
   - 17 : les avis sur l'étude après le ṣubḥ sont d'Ibn Nājī, cité par al-Ḥaṭṭāb.
   - 18 : la règle d'al-Mudawwana est d'Ibn al-Qāsim (al-Mawwāq) ; al-Ḥaṭṭāb ne nomme personne.
3. **Statuts** :
   - mashhūr : 20, Zarrūq (le witr attend le temps choisi du ʿishāʾ).
   - qawl : 17, at-Tādilī, les maîtres et Ibn Nājī ; 18, la recommandation de s'allonger ; 20, l'avis contraire rapporté par al-ʿAdawī ; 21, Ṭāwūs (« خَارِجُ الْمَذْهَبِ »).
   - Les autres avis : `non_precise`.
   - Muʿtamad confirmé pour les huit fiches.
   - Tarjīḥ d'al-Ḥaṭṭāb en 15 (contre az-Zarkashī : Mālik connaissait mieux la pratique des anciens) et en 20 (le witr se refait quand le ʿishāʾ est refait pour l'ordre).
   - Hukm : `makruh`, sauf 19 et 20 `sunna`.
4. **Divergences notables** :
   - 16 : al-Mudawwana, lecture large (al-Lakhmī) ou restrictive (as-Ṣiqillī, Ibn Abī Zamanīn ; Ibn Zarqūn).
   - 17 : fin de la période, approche du lever (Khalīl) ou lever (al-Dardīr ; al-ʿAdawī : « الْمُعْتَمَدَ لِلطُّلُوعِ »).
   - 18 : critère de la réprobation, séparer les deux prières (al-Mudawwana) ou en faire une sunna (al-Dardīr, al-Kharashī).
   - 19 : le witr et la prière sur le défunt (al-Bayān / al-Muqaddimāt ; « اُنْظُرْ ح » chez al-Dasūqī) ; ʿumra et rakʿa du ṭawāf avant le witr.
   - 21 : **divergence**, fin du temps de nécessité pour l'imam (al-Kharashī / al-Bunānī et al-Dasūqī : « فَهُوَ سَهْوٌ »).
5. **Langue** : titres et matn identiques au plan (8 sur 8) ; variantes du matn rappelées (n° 1173). Termes : 6 nouveaux ; 15 repris du glossaire tels quels.
6. **Compréhension** : 15 distingue l'obligatoire et la surérogatoire ; 16 donne les trois cas (grand groupe, petit groupe en lieu connu, petit groupe discret) ; 20 nomme le cas de la nuit de pluie.

## Anomalies n° 1182 à 1184

| N° | Fiche | Sujet | Lecture imprimée | Témoin | Résultat |
|---|---|---|---|---|---|
| 1182 | 18 (Dasūqī 317) | Raison rapportée | « خِلَافًا لِمَنْ قَالَ بِنَدْبِهَا لِأَنَّهَا تُذَكِّرُ الْقَبْرَ » | Sans témoin | **Non résolu** : rattachement de la raison incertain ; non utilisée, non bloquant |
| 1183 | 19 (569/625) | Citation d'Ibn Rushd | « إذَا قِيلَ: إنَّهَا وَاجِبَةٌ » | 91/366–367 : « لِأَنَّهُ قَدْ قِيلَ بِوُجُوبِهِ » | **Précisé** : lu « إذْ » ; non cité |
| 1184 | 19 (569/625) | Citation d'al-Qurṭubī | « وَقَدْ حَافَى عَدَالَتَهُ » | Sans témoin | **Non résolu** : mot altéré ; non utilisé, non bloquant |

Total : 1 184 ; prochain n° = 1185. Non résolus : 52, dont 10 alertes en attente (1126, 1128, 1132, 1133, 1138, 1140, 1141, 1146, 1182, 1184).

## Contrôles techniques
- `node --check` : sal-01-p30.js v30.0, manifeste.js v1.66, glossaire-p3.js v1.76 : OK.
- `verif.js` (glossaires et p30) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 612 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 1 129 | B 1 129 | C 1 129 | D 1 129 ; première réponse de l'unité B (fin 160 : D) ; aucune position répétée, jonctions comprises (deux répétitions corrigées avant livraison en échangeant deux questions en 15 et 20) ; dernière réponse : B ; chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 185 sur 185.
- `controle_site.py` (tout le site) : données 1 097 fiches de règles (plus les synthèses), 1 612 termes, erreurs 0, anomalies 0 ; rendu 1 120 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 161)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -10 ✓ | sal-01-11 : 32 fiches vérifiées sur 45 (01 à 21)
Données : plan-p2.js v1.12 | manifeste.js v1.66 | glossaire-p3.js v1.76 | sal-01-p29.js v29.1 (figé) | sal-01-p30.js v30.0 (≈ 66 Ko)
Quiz : A 1 129 | B 1 129 | C 1 129 | D 1 129 ; dernière réponse : B
Anomalies : 1 184 ; prochain n° = 1185 ; alertes en attente : 10 (audit dû)
Prochaine unité : 162 = audit des alertes en attente, puis sal-01-11-22, -23, -24, -25, -26, -27, -27b, -27c ; Mawāhib, t. 2, p. 76–79 (Shamela 569/626–629) ; al-Dardīr, t. 1, p. 317–318 (Shamela 21604/316–317)
Puis : unité 163 = sal-01-11-28 à -32, synthèse sal-01-11-syn et audit de fin de faṣl
Textes attendus : aucun (lecture sur Shamela)
```
