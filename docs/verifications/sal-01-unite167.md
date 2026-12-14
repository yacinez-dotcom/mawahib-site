# Rapport de vérification — unité 167 (2026-12-14) : les imams derrière qui la prière est nulle (1)

**Unité :** fiches sal-01-12-16, -16b, -17, -18, -19, -20, -21, -22, dans une nouvelle partie `sal-01-p32.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 92–97 (Shamela 569, pages 642–647).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 325–328 (Shamela 21604, pages 324–327).
**Témoins :** al-Kharashī et al-ʿAdawī (91/376–378) ; al-Mawwāq (21611/588–594).
**Fichiers :**
- `data/lecons/sal/sal-01-p32.js` v32.0 (nouvelle partie, ≈ 55 Ko) ;
- `data/manifeste.js` v1.68 (ajout de p32) ;
- `data/glossaire-p3.js` v1.81, avec 3 termes : مَعْتُوه, فَاسِقٌ بِجَارِحَةٍ, مُحْدِث ;
- inchangés : plan-p2.js v1.14, sal-01-p31.js v31.2 (figé), le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite167\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 105 fragments arabes, tous trouvés dans les pages lues (569/642–647 ; sharḥ et ḥāshiya 21604/324–327 ; al-Kharashī et al-ʿAdawī 91/376–378 ; al-Mawwāq 21611/588–594).
2. **Attributions** : chaque citation a été cherchée séparément dans Mawāhib, le sharḥ, la ḥāshiya, al-Kharashī, al-ʿAdawī et al-Mawwāq. Deux corrections avant livraison :
   - 20 : le mérite du groupe obtenu en désignant un remplaçant revient à al-Dardīr ; la précision « s'ils avaient déjà rattrapé une rakʿa » revient à al-Dasūqī.
   - 22 : l'argument de Gabriel est d'un shaykh cité par Ibn Abī Yaḥyā, et Ibn Rushd l'énonce dans al-Ajwiba (par al-Mawwāq). Il n'est pas attribué à Ibn Rushd seul.
3. **Statuts** :
   - **mashhūr** :
     - 18 : Ibn Bazīza (refaire toujours) et al-Shabībī (refaire dans le temps). Les deux « mashhūr » sont contradictoires ; la fiche les montre côte à côte.
     - 20 : Ibn Nājī.
     - 21 : al-Burzulī.
     - 22 : Zarrūq.
   - **rājiḥ** :
     - 18 : Ibn Yūnus (« الصَّوَابُ »).
     - 19 : Ibn al-Ḥājib (« وَالْأَصَحُّ »).
   - **qawl** : les autres avis nommés. **`non_precise`** : le reste.
   - **Muʿtamad** : confirmé par al-Dardīr et al-Dasūqī pour les 8 fiches, avec trois écarts :
     - **18** : l'avis retenu s'écarte du texte de Khalīl. Pour al-Dardīr et al-Kharashī, la prière derrière le pervers est valide, mais réprouvée, si son péché ne touche pas la prière. La règle pratique donne l'avis retenu (alerte non bloquante).
     - **17** : al-Dardīr et al-Dasūqī valident l'imam lucide entre deux crises, contre al-Kharashī.
     - **22** : al-Dasūqī précise al-Dardīr ; la condition « savoir qu'il y a des obligations et des sunan » est « خِلَافُ الْمُعْتَمَدِ ».
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces passages, faits de citations.
   - **Hukm** :
     - `makruh` : 18, d'après al-Kharashī : « وَعَلَى الْمُعْتَمَدِ الِاقْتِدَاءُ بِهِ مَكْرُوهٌ » ;
     - `fard` avec la nature `shart` : les 7 autres fiches. Le passage ne donne pas de degré ; il s'agit d'une condition pour pouvoir suivre l'imam, et une alerte le signale.
4. **Divergences notables** :
   - 16 : trois avis sur l'imam qui se révèle non-musulman (par Ibn ʿArafa, dans al-Dasūqī).
   - 17 : l'imam qui dirige lucide entre deux crises (al-Kharashī d'un côté ; al-Dardīr et al-Dasūqī de l'autre).
   - 18 : Khalīl et Ibn Bazīza d'un côté ; l'avis retenu de l'autre. Trois « mashhūr » différents.
   - 19 : le retardataire qui suit un autre retardataire devenu remplaçant.
   - 20 : l'imam qui continue exprès sans ablutions (Ibn al-Qāsim / Ashhab et Ibn ʿAbd al-Ḥakam) ; le suiveur qui avertit aussitôt l'imam (ʿAbq / Bannānī).
   - 22 : la condition posée par al-Dardīr (al-Dasūqī).
5. **Langue** :
   - Titres et matn identiques au plan (8 sur 8).
   - 22 : la lecture « عِلْمٍ » est confirmée par al-Dardīr, qui écrit lui-même « أَوْ عِلْمٍ », et par le lemme d'al-Mawwāq (n° 1187).
   - Termes : 3 nouveaux. Repris du glossaire tels quels : إِمَامَة, مُؤْتَمّ, خُنْثَى مُشْكِل, عَدَالَة, مَسْبُوق, مَأْمُوم, جُنُب, اسْتِخْلَاف, رُكْن, رُكْنٌ قَوْلِيّ, رُكْنٌ فِعْلِيّ.
6. **Compréhension** :
   - 18 et 22 disent dans la règle pratique ce que retiennent les témoins tardifs.
   - 20 distingue les cas où la prière des suiveurs reste valide.

## Anomalie (n° 1189)
| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1189 | 18 | Chez al-Dardīr (21604/325), Shamela imprime « فَتُصْبِحُ إمَامَةُ الْفَاسِقِ بِالْجَارِحَةِ » ; le contexte exige « فَتَصِحُّ ». | **Précisé** : le sens est confirmé par la phrase qui précède (« وَالْمُعْتَمَدُ أَنَّهُ لَا تُشْتَرَطُ عَدَالَتُهُ ») et par al-Kharashī (« ثُمَّ إنَّ الْمُعْتَمَدَ صِحَّةُ الصَّلَاةِ خَلْفَ الْفَاسِقِ »). Signalé dans la fiche, alerte non bloquante. |

Autre point signalé dans la fiche 16, sans anomalie : le nom « ابْنُ حَزْمٍ » (569/642) est reproduit tel que l'imprimé le donne, sans autre témoin pour le vérifier.

Total : 1 189 ; prochain n° = 1190. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Contrôles techniques
- `node --check` : sal-01-p32.js v32.0, manifeste.js v1.68, glossaire-p3.js v1.81 : OK.
- `verif.js` (glossaires et p32) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 624 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 174 | B 1 174 | C 1 174 | D 1 174.
  - Première réponse de l'unité : A ; la dernière de l'unité 166 était B.
  - Aucune position répétée, jonctions comprises (p22 à p32) ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 105 sur 105.
- `controle_site.py` (tout le site) : données 1 140 fiches de règles (plus les synthèses), 1 624 termes, erreurs 0, anomalies 0 ; rendu 1 164 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-14 (fin de l'unité 167)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -11 ✓ | sal-01-12 : squelette (36 segments) ; 01 à 22 ✓ (30 fiches)
Données : plan-p2.js v1.14 | manifeste.js v1.68 | glossaire-p3.js v1.81 | sal-01-p32.js v32.0 (≈ 55 Ko)
Quiz : A 1 174 | B 1 174 | C 1 174 | D 1 174 ; dernière réponse : B
Anomalies : 1 189 ; prochain n° = 1190 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 168 = sal-01-12-23, -24, -25, -25b, -26, -27 (fin du faṣl sal-01-12 dans plan.js) et la fiche de synthèse sal-01-12-syn (Mawāhib, t. 2, p. 97–99, Shamela 569/647–649 ; al-Dardīr, t. 1, p. 327–329, Shamela 21604/326–328), à la suite dans sal-01-p32.js
Textes attendus : aucun (lecture sur Shamela)
```
