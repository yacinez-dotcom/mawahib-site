# Rapport de vérification — unité 165 (2026-12-13) : refaire sa prière (avec qui, quelles prières, le maghrib refait par oubli), l'imam qui refait, l'imam attitré

**Unité :** fiches sal-01-12-06, -06b, -07, -07b, -08, -08b, -09, -10, à la suite dans `sal-01-p31.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 87–88 (Shamela 569, pages 637–638).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 321–323 (Shamela 21604, pages 320–322).
**Témoins :** al-Kharashī et al-ʿAdawī (91/372–374) ; al-Mawwāq (21611/579–583).
**Fichiers :** `data/lecons/sal/sal-01-p31.js` v31.1 (≈ 107 Ko) ; `data/glossaire-p3.js` v1.79 (1 terme : دَاخِل) ; `data/plan-p2.js` v1.14 (titre de 08). Inchangés : manifeste.js v1.67, le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite165\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 119 fragments arabes, tous trouvés dans les pages lues (569/637–638 ; sharḥ et ḥāshiya 21604/320–322 ; al-Kharashī et al-ʿAdawī 91/372–374 ; al-Mawwāq 21611/579–583). Deux citations ont été écourtées avant d'être écrites, parce que l'imprimé y colle deux mots :
   - 07 : « قَبْلَهُص » (al-Ḥaṭṭāb) ;
   - 08 : « نَفْلٍوَإِذَا » (al-Dardīr).
2. **Attributions** : chaque citation a été cherchée séparément dans Mawāhib, le sharḥ, la ḥāshiya, al-Kharashī, al-ʿAdawī et al-Mawwāq ; chaque citation est rattachée au bon témoin. Corrections avant livraison :
   - 08 : l'avis d'al-Lakhmī (par Ibn ʿArafa) a été reformulé au plus près du texte : la validité dépend de l'intention de l'imam (l'obligatoire, ou une surérogatoire).
   - 10 : l'ajout d'ʿAbd al-Wahhāb est rattaché à al-Ḥaṭṭāb, et non à al-Juzūlī, car le passage ne dit pas clairement qui le rapporte.
3. **Statuts** :
   - mashhūr :
     - 06 : « الْمَشْهُورُ لَا يُعِيدُ مَا لَمْ يَكُنْ إمَامًا رَاتِبًا » (al-Juzūlī).
   - rājiḥ :
     - 06 : ne pas refaire avec une seule personne (« عَلَى الْأَصَحِّ », Ibn al-Ḥājib ; « وَالرَّاجِحُ », al-Dardīr) ;
     - 08 : refaire en groupe (« وَهُوَ الرَّاجِحُ », al-Shādhilī, par al-Dasūqī).
   - qawl :
     - 06 : at-Tawḍīḥ, al-Lubāb, Ibn ʿAbd al-Salām ;
     - 06b : Abū Isḥāq ;
     - 07 : le samāʿ de ʿĪsā, et pour le ʿishāʾ, al-Dardīr et Ibn ʿĀshir ;
     - 08 : Saḥnūn, al-Lakhmī ;
     - 09 : Saḥnūn, certains savants, al-Māzarī ;
     - 10 : al-Ghubrīnī, al-Lakhmī.
   - Les autres : `non_precise`.
   - Muʿtamad :
     - confirmé par al-Dardīr et al-Dasūqī pour 06, 07, 07b, 08, 08b, 09 et 10 ;
     - **06 et 08** : l'avis retenu s'écarte du texte de Khalīl, et la règle pratique donne l'avis retenu (alerte non bloquante) ;
     - **06b non tranché pour le maghrib** : interdit (al-Dardīr) ou réprouvé (Abū Isḥāq, par al-Dasūqī d'après Bannānī) ; alerte non bloquante.
   - Tarjīḥ d'al-Ḥaṭṭāb : aucun dans ces passages. À la fiche 08, il laisse une question ouverte (« هَلْ يَلْزَمُهُ وَالْمَأْمُومِينَ إعَادَةٌ؟ »), notée dans les remarques.
   - Hukm :
     - `mandub` : 06 ;
     - `haram` : 06b ;
     - `wajib` : 07 (interrompre, « وُجُوبًا » ; ajouter une rakʿa est seulement recommandé), 07b, 08 ;
     - `fard` : 08b ; le passage ne donne pas de degré, la conduite à tenir est retenue ;
     - `makruh` : 09 ;
     - `sunna` : 10.
4. **Divergences notables** :
   - 06 : **divergence** entre Khalīl (« وَلَوْ مَعَ وَاحِدٍ ») et le mashhūr, Ibn al-Ḥājib, Ibn ʿArafa (« وَلَا أَعْرِفُهُ ») et al-Dardīr.
   - 06b : **divergence** pour le maghrib : interdit ou réprouvé.
   - 07 : **divergence** après une rakʿa achevée : ajouter une rakʿa (Mudawwana, al-Wāḍiḥa) ou interrompre (samāʿ de ʿĪsā, par al-Mawwāq). **Divergence** pour le ʿishāʾ après le witr : interrompre dans tous les cas (al-Dardīr, al-Kharashī) ou comme le maghrib (Ibn ʿĀshir, avis retenu par le shaykh d'al-Dasūqī).
   - 08 : **divergence** : refaire seul ou en groupe ; et l'imam a-t-il le mérite du groupe (al-Nāṣir, par al-Kharashī : oui ; al-Dasūqī : non) ?
   - 09 : **divergence** entre réprouvé, permis, permis à la dernière rakʿa et interdit ; **divergence** pour l'allongement de la récitation (ʿAbq / Bannānī).
   - 10 : **divergence** sur « Rabbanâ wa-laka l-ḥamd » (al-Ghubrīnī et Ibn Nājī / le shaykh d'al-Dasūqī).
5. **Langue** :
   - Titres et matn identiques au plan (8 sur 8). Le titre de 08 a été corrigé dans plan-p2.js v1.14 : « … la refont », sans « seuls », car le mot « أَفْذَاذًا » est jugé faible par al-Dardīr.
   - Termes : 1 nouveau (دَاخِل). Repris du glossaire tels quels : رَاتِب, مُعِيد, مَغْرِب, الْوِتْر, عَقْدُ الرَّكْعَة, سُجُودُ السَّهْوِ, بَعْدِيّ, مُؤْتَمّ, مُتَنَفِّل, مُفْتَرِض, تَفْوِيض, رُكُوع, فَذّ, فَضْلُ الْجَمَاعَةِ.
6. **Compréhension** :
   - 06 et 08 disent dans la règle pratique ce que retient al-Dardīr.
   - 07 et 07b donnent le moment du souvenir comme critère.
   - 10 donne les conditions dans la règle pratique.

## Anomalie (n° 1188)
| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1188 | 07 | Al-ʿAdawī (91/373) cite Ṭafā : al-Mawwāq aurait oublié le texte de la Mudawwana, qui préfère ajouter une rakʿa, « وَأَعْجَبُ مِنْهُ تَقْلِيدُ الزَّرْقَانِيِّ وَح لَهُ ». Or, dans le passage lu (569/637), al-Ḥaṭṭāb dit seulement : « فَإِنَّهُ يَشْفَعُهَا وَيُسَلِّمُ ». | **Précisé** : le passage d'al-Ḥaṭṭāb sur ce segment ne suit pas al-Mawwāq ; le reproche de Ṭafā vise peut-être un autre passage (par exemple « وَإِقَامَةُ مَغْرِبٍ »). Signalé dans la fiche, alerte non bloquante. |

Total : 1 188 ; prochain n° = 1189. Non résolus : 46 (dont 4 alertes en attente : 1132, 1146, 1182, 1184).

## Contrôles techniques
- `node --check` : sal-01-p31.js v31.1, glossaire-p3.js v1.79, plan-p2.js v1.14 : OK.
- `verif.js` (glossaires et p31) : 14 fiches, A 14 | B 14 | C 14 | D 14, 1 619 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 158 | B 1 158 | C 1 158 | D 1 158.
  - Première réponse de l'unité : A ; la dernière de l'unité 164 était C.
  - Aucune position répétée, jonctions comprises (p22 à p31) ; dernière réponse : D.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 119 sur 119.
- `controle_site.py` (tout le site) : données 1 124 fiches de règles (plus les synthèses), 1 619 termes, erreurs 0, anomalies 0 ; rendu 1 148 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 165)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -11 ✓ | sal-01-12 : squelette (36 segments) ; 01 à 10 ✓ (14 fiches)
Données : plan-p2.js v1.14 | manifeste.js v1.67 | glossaire-p3.js v1.79 | sal-01-p31.js v31.1 (≈ 107 Ko)
Quiz : A 1 158 | B 1 158 | C 1 158 | D 1 158 ; dernière réponse : D
Anomalies : 1 188 ; prochain n° = 1189 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 166 = sal-01-12-11, -12, -13, -14, -14b, -14c, -15, -15b (Mawāhib, t. 2, p. 88–92, Shamela 569/638–642 ; al-Dardīr, t. 1, p. 323–325, Shamela 21604/322–324), à la suite dans sal-01-p31.js
Textes attendus : aucun (lecture sur Shamela)
```
