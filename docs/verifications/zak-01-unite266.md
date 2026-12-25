# Rapport de vérification — unité 266 (2026-12-25) : le minimum des récoltes, les espèces concernées, la forme de ce que l'on donne

**Unité :** fiches zak-01-02-01, -02, -03, -04, -05, -05b, -06, -06b (8 fiches). Début du faṣl zak-01-02 (la zakât des récoltes et des fruits).
**Source :** Mawāhib al-Jalīl, t. 2, p. 278–281 (Shamela 569, pages 828–831). Le segment 05b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 447–449 (Shamela 21604, pages 446–448).
**Témoins :** al-Kharashī et al-ʿAdawī (91/521–523) ; al-Mawwāq (21611/842–846) ; ʿUlaysh (21614/549–551) ; at-Tawḍīḥ (14442/817–823, 834–835) ; Ibn ʿArafa (16968/476–478, 484).

**Fichiers :**
- `data/lecons/zak/zak-01-p3.js` v1.1 (≈ 98 Ko) ;
- `data/glossaire-p3.js` v2.63 (7 termes : وَسْق, مُدّ, خَرَاج, رِطْل, دِرْهَمُ الْكَيْلِ, قَطَانِيّ, زَبِيب) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite266\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 55 fragments arabes cherchés par empreintes dans les pages lues. 53 trouvés ; « يَجُوزُ الْإِخْرَاجُ مِنْ ثَمَنِهِ أَوْ حَبِّهِ » (06b) est à cheval sur deux pages d'al-Dardīr (21604/447–448), vérifié par lecture ; « مِمَّا لَا مَالِكَ لَهُ » (05) est une lecture proposée, signalée en alerte. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 05 : l'avis d'at-Tawḍīḥ sur la figue était glosé ; ramené à ses mots. Divergence sur le carthame ajoutée.
   - 05b : statut `mashhur` de l'avis de Mālik retiré (non dit dans le texte) : `non_precise`.
   - 06b : divergence sur les fèves vertes réécrite d'après al-Dasūqī ; al-Bunānī y voit un autre muʿtamad qu'al-Dardīr.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; 06b : confirmé pour ce qui ne sèche pas, discuté pour les fèves vertes.
   - **Mashhūr** : 05 (pas de zakât sur les fruits) ; 06 (de l'huile, même si les olives sont vendues) ; 06b (une part du prix).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 04 (« هَذَا هُوَ الصَّحِيحُ الْمُعْتَمَدُ »).
   - **Hukm** : `fard` 1, `wajib` 7.
4. **Calculs** relus : 5 × 60 = 300 sâʿ ; × 4 = 1 200 moudd ; 300 × 5⅓ = 1 600 ratl ; 72 × 7/10 = 50,4 grains ; 450 moins un tiers = 300 ; un vingtième de 200 = 10 ; de 4 000 = 200.
5. Aucun des textes lus ne convertit ces mesures en kilogrammes ou en litres : signalé dans 01 et 03.

## Anomalies n° 1583 à 1588

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1583 | 01 | Mawāhib (569/828) : « بِمُدٍّ مُعَبَّرٍ ». | **Corrigé** d'après al-Kharashī et at-Tawḍīḥ : « مُعَيَّرٍ ». |
| 1584 | 05 | Al-Kharashī (91/522) : la graine de radis est citée des deux côtés. | **Précisé** par al-ʿAdawī : radis rouge, puis radis blanc. |
| 1585 | 05 | Mawāhib (569/829) : « مَا لَا مَالِكَ ». | **Précisé** : « مِمَّا لَا مَالِكَ لَهُ », lecture proposée. |
| 1586 | 06 | Mawāhib (569/831) : « وَمَا لَا زَيْتَ مِثْلُ مَا لَزِمَهُ زَيْتًا ». | **Corrigé** d'après at-Tawḍīḥ (14442/835) : « وَمَا لَهُ زَيْتٌ ». |
| 1587 | 06b | ʿUlaysh (21614/551) : « أَنْ يَبِيعَ ». | **Corrigé** d'après al-Dardīr : « إنْ بِيعَ ». |
| 1588 | 06b | Al-Dasūqī (21604/447) : « مَا لَا يَتَرَتَّبُ ». | **Corrigé** d'après Ibn ʿArafa (16968/484) et ʿUlaysh : « مَا لَا يَتَزَبَّبُ ». |

Total : 1 588 ; prochain n° = 1589. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` : 1 994 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 827 | B 1 827 | C 1 827 | D 1 827. Unité 266 : 32 questions, 8 par position ; première réponse : C ; dernière : D.
- `controle_site.py` : 1 771 fiches, erreurs 0, anomalies 0 ; rendu des 78 fiches de la zakât (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 267 = zak-01-02-07 à -14 (Mawāhib t. 2, p. 281–284, 569/831–834).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 266)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 : 8 fiches sur 38
Données : plan-p3.js v1.9 | manifeste.js v1.92 | glossaire-p3.js v2.63 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.4 (figé) | zak-01-p3.js v1.1
Quiz : A 1 827 | B 1 827 | C 1 827 | D 1 827 ; dernière réponse : D
Anomalies : 1 588 ; prochain n° = 1589 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 267 = zak-01-02-07 à -14, Mawāhib t. 2, p. 281–284
Textes attendus : aucun (lecture sur Shamela)
```
