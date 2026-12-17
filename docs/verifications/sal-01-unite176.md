# Rapport de vérification — unité 176 (2026-12-17) : surérogatoire derrière l'obligatoire, passage du seul au groupe, suivi dans le takbīr d'entrée, la salutation et les gestes

**Unité :** fiches sal-01-13-41, -41b, -42, -42b, -43, -43b, -44, -45, dans une nouvelle partie `sal-01-p35.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 126–128 (Shamela 569, pages 676–678) ; pour 41b, aussi p. 122 et 124 (569/672, 674).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 339–341 (Shamela 21604, pages 338–340).
**Témoins :** al-Kharashī et al-ʿAdawī (91/393–396) ; al-Mawwāq (21611/622–626).
**Fichiers :**
- `data/lecons/sal/sal-01-p35.js` v35.0 (nouvelle partie, ≈ 55 Ko ; `sal-01-p34.js` est figé à ≈ 180 Ko) ;
- `data/manifeste.js` v1.71 (ajout de p35) ;
- `data/glossaire-p3.js` v1.90, avec 5 termes : مُنْفَرِد, مُتَابَعَة, مُسَاوَاة, مُسَاوَقَة, سَبْق ;
- inchangés : plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite176\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 6 alertes en attente après cette unité (seuil : plus de 8). Deux anomalies nouvelles (n° 1194 et 1195, ci-dessous).

## Contrôles
1. **Traçabilité** : 139 fragments arabes cherchés, 138 trouvés dans les pages lues :
   - Mawāhib : 569/672–678 ;
   - sharḥ et ḥāshiya : 21604/338–340 ;
   - al-Kharashī et al-ʿAdawī : 91/393–396 ;
   - al-Mawwāq : 21611/622–626.

   Le fragment non trouvé est attendu : le titre du bāb dans l'en-tête de la nouvelle partie.

   Corrections faites avant livraison : 44, « الْمُسَاوَقَةُ » avec l'article, comme dans le texte ; 43b, guillemets imbriqués retirés autour du hadith ; 44, une citation collée à « لِـ » chez al-Dasūqī remplacée par une transcription.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 41 : la permission est d'al-Māzirī, rapportée par Ibn ʿArafa ; la réserve « عَلَى جَوَازِ النَّفْلِ بِأَرْبَعٍ » est d'Ibn ʿArafa.
   - 41b : l'avis répandu est celui d'al-Qabbāb, cité par al-Ḥaṭṭāb sous la fiche 33.
   - 42b : al-Kharashī nomme Yaḥyā b. ʿUmar et Saḥnūn pour les deux avis sans les répartir expressément ; la fiche ne les répartit pas.
   - 43 : la nullité quand on commence en même temps que l'imam est d'Ibn Ḥabīb et Aṣbagh (rājiḥ selon al-Dasūqī), l'avis opposé d'Ibn al-Qāsim et Ibn ʿAbd al-Ḥakam.
   - 44 : la citation qui suit Ibn ʿArafa dans Mawāhib n'a pas d'auteur nommé ; elle n'est pas attribuée (n° 1194).
3. **Statuts** :
   - **mashhūr** : 41b (nullité, d'après al-Qabbāb) ; 45 (validité quand l'imam rejoint le suiveur dans le geste, d'après al-Burzulī).
   - **rājiḥ** : 43 et 43b (nullité quand on commence avec l'imam ; al-Dasūqī et Ibn Rushd).
   - **qawl** : 43 et 43b (avis d'Ibn al-Qāsim).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour 7 fiches ; **non confirmé** pour 42b, al-Dardīr et al-Dasūqī donnant les deux avis sans en retenir un.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 41 (réprobation légère), 42 (objection à « كَالْعَكْسِ »), 44 (avec Ibn ʿArafa ; al-Jallāb), 45 (nullité exprès ou par oubli, si le pilier n'est pas refait).
   - **Hukm** : `mubah` (41, 44) ; `haram`, nature `mubtil` (41b, 42, 43b) ; `wajib` (42b, nature `autre` ; 43, nature `shart`) ; `haram`, nature `autre` (45).
4. **Divergences notables** (mentions de « ح » et de « خِلَافًا لِـ » des pages 338–340 relevées) :
   - 41 : permis ou seulement valide (al-Dasūqī, al-Kharashī, al-ʿAdawī, al-Ḥaṭṭāb).
   - 42 : l'objection d'al-Ḥaṭṭāb (« يَنْدَفِعُ مَا ذَكَرَهُ ح ») et la réponse de Bannānī.
   - 43 : « خِلَافًا لِاسْتِظْهَارِ ابْنِ عَرَفَةَ الصِّحَّةَ » (n° 1194).
   - 43b : le résumé d'al-Bayān par al-Kharashī, contesté par al-ʿAdawī.
   - 45 : faire le geste en même temps (réprouvé / « فَمَمْنُوعٌ فِي الْجُمْلَةِ » chez al-Bājī).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8). Variantes signalées : 44 (« إلَّا » chez al-Dardīr ; fin du segment absente du « ص »), 45 (fin absente du « ص »).
   - Termes : 5 nouveaux. Repris du glossaire tels quels : نَفْل, فَرْض, مُتَنَفِّل, مُفْتَرِض, فَذّ, رُعَاف, اِسْتِخْلَاف, تَكْبِيرَةُ الْإِحْرَامِ, سَلَام, شَكّ, مَأْمُوم, رُكُوع, رُكْن. Le terme عَاجِز, défini au glossaire dans un autre sens, a été retiré de la fiche 42b.
6. **Compréhension** :
   - 43, 43b et 44 se lisent ensemble : après l'imam, valide ; en même temps ou avant, nul ; aussitôt après, valide.
   - 45 sépare le jugement (interdit, réprouvé) de la validité (part obligatoire faite avec l'imam).

## Anomalies n° 1194 et 1195

| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1194 | 43, 44 (569/677 ; 21604/339) | Al-Ḥaṭṭāb cite Ibn ʿArafa : « وَالْأَظْهَرُ بُطْلَانُهَا؛ لِأَنَّ الْمُعْتَبَرَ كُلُّ التَّكْبِيرِ لَا بَعْضُهُ », suivi d'une citation sans auteur (« قَوْلُهُ: وَتَأَخَّرَ عَنْهُ … كَافٍ انْتَهَى ») ; al-Dasūqī prête à Ibn ʿArafa une préférence pour la validité quand le suiveur commence après l'imam et finit avant lui | Ibn ʿArafa non relu (16968) | **Non résolu** : cas exact visé par Ibn ʿArafa et auteur de la citation incertains ; signalé dans les fiches, non bloquant |
| 1195 | 43b (21611/623) | Al-Mawwāq : « مَنْ أَحْرَمَ مِنْ الْإِمَامِ أَجْزَأَهُ » | même page : Ibn Rushd, « إذَا ابْتَدَأَ بِتَكْبِيرَةِ الْإِحْرَامِ مَعَهُ مَعًا » | **Précisé** : lu « maʿa » (avec) ; non cité |

Total : 1 195 ; prochain n° = 1196. Non résolus : 48, dont 6 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194.

## Contrôles techniques
- `node --check` : sal-01-p35.js v35.0, manifeste.js v1.71, glossaire-p3.js v1.90 : OK.
- `verif.js` (glossaires et p35) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 664 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 244 | B 1 244 | C 1 244 | D 1 244.
  - Première réponse de l'unité : A ; la dernière de l'unité 175 était D.
  - Aucune position répétée, jonctions comprises (p34 → p35) ; dernière réponse : A.
  - Chaque fiche a une mise en situation.
- Les 32 questions relues avec le choix désigné ; une erreur corrigée avant livraison (42, q2 : le choix désigné ne correspondait pas à la bonne réponse ; position B gardée).
- Termes des fiches identiques au glossaire (graphie, transcription, définition).
- `controle_site.py` : données de tout le site : 1 208 fiches de règles (plus les synthèses), 1 664 termes, erreurs 0, anomalies 0 ; rendu des 62 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-17 (fin de l'unité 176)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 45 ✓ (62 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.71 | glossaire-p3.js v1.90 | sal-01-p35.js v35.0 (≈ 55 Ko)
Quiz : A 1 244 | B 1 244 | C 1 244 | D 1 244 ; dernière réponse : A
Anomalies : 1 195 ; prochain n° = 1196 ; alertes en attente : 6 (1132, 1146, 1182, 1184, 1193, 1194)
Prochaine unité : 177 = sal-01-13-46, -47, -47b, -47c, -47d, -47e, -48, -48b (Mawāhib, t. 2, p. 128–129, Shamela 569/678–679 ; al-Dardīr, t. 1, p. 341–342, Shamela 21604/340–341), à la suite dans sal-01-p35.js
Textes attendus : aucun (lecture sur Shamela)
```
