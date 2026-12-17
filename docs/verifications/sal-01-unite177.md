# Rapport de vérification — unité 177 (2026-12-17) : retour de celui qui devance l'imam, qui est le plus digne de diriger la prière, places de l'homme seul, de deux hommes et de l'enfant

**Unité :** fiches sal-01-13-46, -47, -47b, -47c, -47d, -47e, -48, -48b, à la suite dans `sal-01-p35.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 128–129 (Shamela 569, pages 678–679).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 341–344 (Shamela 21604, pages 340–343).
**Témoins :** al-Kharashī et al-ʿAdawī (91/396–399) ; al-Mawwāq (21611/625–628).
**Fichiers :**
- `data/lecons/sal/sal-01-p35.js` v35.1 (≈ 126 Ko) ;
- `data/glossaire-p3.js` v1.91, avec 14 termes : رَافِع, خَافِض, سُلْطَان, رَبُّ الْمَنْزِلِ, مُسْتَأْجِر, زَائِدُ فِقْهٍ, سِنُّ الْإِسْلَامِ, خَلْق, خُلُق, نَقْصُ مَنْعٍ, نَقْصُ كُرْهٍ, اسْتِنَابَةُ النَّاقِصِ, مُحَاذَاة, عَقَلَ الْقُرْبَةَ ;
- inchangés : manifeste.js v1.71, plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite177\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 6 alertes en attente après cette unité (seuil : plus de 8). Six anomalies nouvelles (n° 1196 à 1201, ci-dessous), toutes précisées.

## Contrôles
1. **Traçabilité** : 169 fragments arabes cherchés, 168 trouvés dans les pages lues :
   - Mawāhib : 569/676–681 ;
   - sharḥ et ḥāshiya : 21604/338–345 ;
   - al-Kharashī et al-ʿAdawī : 91/394–402 ;
   - al-Mawwāq : 21611/622–634.

   Le fragment non trouvé est attendu : « ذَكَرٌ أَوْ أُنْثَى », dans la définition de صَبِيّ reprise du glossaire (passage antérieur).

   Corrections faites avant livraison : 46, « وَهُوَ الْمُعَوَّلُ » avec le wāw, comme dans al-Kharashī ; 48, « شَبَّهَ فِي النَّدْبِ » sans « ثُمَّ », collé au mot précédent dans le texte de Shamela.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 46 : l'égalité de celui qui se penche et de celui qui se relève est d'Ibn Ghāzī, approuvée par al-Ḥaṭṭāb ; l'avis de l'école attribué à Mālik est d'Ibn Ḥabīb, rapporté par Ibn Rushd (al-Bayān) ; la réponse du samāʿ d'Ashhab n'est pas attribuée à un nom.
   - 47 : la phrase sur la belle voix est d'Ibn Rushd, rapportée par Ibn ʿArafa (n° 1196).
   - 47b : « قَالَ غَيْرُهُ » chez al-Mawwāq : avis rapporté sans attribution.
   - 47c : l'inversion de l'apparence et du caractère est d'Ibn Hārūn (al-Dasūqī : « وَمِنْ النَّاسِ » = Ibn Hārūn).
   - 47e : les trois lectures sont rapportées par al-Dasūqī (al-Dardīr ; al-Bisāṭī, al-Mawwāq et Bahrām ; al-Nāṣir al-Laqānī) ; la conclusion commune est d'al-Bunānī (« بْن »).
3. **Statuts** :
   - **mashhūr** : 46 (distinction de Khalīl entre celui qui se relève et celui qui se penche, d'après al-Kharashī).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 8 fiches. Pour 46, l'avis retenu contredit la lettre du matn (« وَالْمُعْتَمَدُ أَنَّهُ يُؤْمَرُ بِالرُّجُوعِ لَهُ كَالرَّافِعِ ») ; le jugement du retour (sunna ou obligation) reste non tranché.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 46 (avec Ibn Ghāzī).
   - **Hukm** : `sunna`, nature `autre` (46 : avis de Mālik rapporté par al-Dardīr, alerte) ; `mandub`, nature `autre` (47, 47b, 47c, 47e) ; `mandub`, nature `shart` (47d) ; `mandub`, nature `adab` (48, 48b).
4. **Divergences notables** (mentions de « ح » et de « خِلَافًا لِـ » des pages 340–343 relevées : la mention de « ح » de la page 343 porte sur le segment 49, pour l'unité suivante) :
   - 46 : celui qui se penche (Khalīl ; al-Ḥaṭṭāb et Ibn Ghāzī ; al-Dardīr ; al-Kharashī et al-ʿAdawī) ; sunna ou obligation (al-Dasūqī : al-Mawwāq retient l'obligation).
   - 47 : la belle voix (al-Qarāfī, Ibn Rushd, ʿIyāḍ).
   - 47b : l'emprunteur (« خِلَافًا لِمَا فِي عبق », al-Dasūqī contre al-Zurqānī ; al-ʿAdawī).
   - 47c : le vêtement (al-Dardīr « وَلَوْ غَيْرَ أَبْيَضَ » ; al-Dasūqī et al-ʿAdawī : le blanc).
   - 47d, 47e : à qui se rapportent la condition et la délégation (al-Dardīr, al-Kharashī, al-ʿAdawī ; trois lectures chez al-Dasūqī).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8). Variantes signalées : 46 (« بِعَوْدَةٍ » chez al-Mawwāq), 47c (« بِسِنِّ الْإِسْلَامِ » et un seul « بِخُلُقٍ » chez al-Mawwāq), 47d (« كُرِهَ » / « كُرْهٍ »).
   - Termes : 14 nouveaux. Repris du glossaire tels quels : مَأْمُوم, رُكُوع, سُجُود, إِمَامَة, اِسْتِخْلَاف, إِمَام, صَبِيّ, بَالِغ, صَفّ. Le terme اسْتِنَابَة, défini au glossaire pour une partie d'un acte, n'est pas repris : nouveau terme اسْتِنَابَةُ النَّاقِصِ.
6. **Compréhension** :
   - 47 à 47e se lisent ensemble : sulṭān, maître de maison, puis l'ordre des qualités, à condition de n'avoir aucun défaut, le sulṭān et le maître de maison gardant leur droit et désignant un autre.
   - 46 dit d'abord la règle retenue (celui qui se penche revient aussi), puis la lettre du matn.

## Anomalies n° 1196 à 1201

| N° | Fiche | Constat | Témoin | Résultat |
|---|---|---|---|---|
| 1196 | 47 (569/679) | « وَقَالَ ابْنُ عَرَفَةَ وَابْنُ رُشْدٍ » | même page : « وَمَا ذَكَرَهُ عَنْ ابْنِ رُشْدٍ » ; al-Mawwāq (21611/627) donne la phrase à Ibn Rushd | **Précisé** : Ibn ʿArafa rapporte Ibn Rushd |
| 1197 | 47c (21611/627) | Al-Mawwāq : « ثُمَّ بِسِنِّ الْإِسْلَامِ » et un seul « بِخُلُقٍ » | al-Dardīr (21604/342) et al-Kharashī (91/396) : « بِسِنِّ إسْلَامٍ … بِخَلْقٍ ثُمَّ بِخُلُقٍ » | **Précisé** : le plan suit al-Dardīr et al-Kharashī |
| 1198 | 47d (21604/342 ; 91/398 ; 21611/627) | Al-Dardīr « أَوْ كُرِهَ » ; al-Kharashī « إنْ عُدِمَ نَقْصُ مَنْعٍ أَوْ كُرْهٍ » ; al-Mawwāq « أَوْ كُرْهٍ » | — | **Précisé** : même sens ; le plan suit al-Dardīr |
| 1199 | 46 (21604/340) | Al-Dardīr : « لَا لِأَنَّ الْخَفْضَ لَيْسَ مَقْصُودًا لِذَاتِهِ » | même page, lemme d'al-Dasūqī : « لِأَنَّ الْخَفْضَ لَيْسَ مَقْصُودًا لِذَاتِهِ » | **Précisé** : raison rapportée sans « لَا » |
| 1200 | 46 (569/678) | Ibn Rushd (par al-Ḥaṭṭāb) : « يَسْبِقُ الْإِمَامَ بِلَا رُكُوعٍ » | al-Mawwāq (21611/625), même citation : « يَسْبِقُ الْإِمَامَ بِالرُّكُوعِ » | **Précisé** : lu « بِالرُّكُوعِ » ; non cité |
| 1201 | 46 (21611/625) | Al-Mawwāq, matn : « بِعَوْدَةٍ » | Mawāhib (569/678), al-Dardīr, al-Kharashī : « بِعَوْدِهِ » | **Précisé** : le plan suit « بِعَوْدِهِ » |

Total : 1 201 ; prochain n° = 1202. Non résolus : 48, dont 6 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194.

## Contrôles techniques
- `node --check` : sal-01-p35.js v35.1, glossaire-p3.js v1.91 : OK.
- `verif.js` (glossaires et p35) : 16 fiches, A 16 | B 16 | C 16 | D 16, 1 678 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 252 | B 1 252 | C 1 252 | D 1 252.
  - Unité 177 : A 8 | B 8 | C 8 | D 8 ; première réponse : D (la dernière de l'unité 176 était A).
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- Les 32 questions relues avec le choix désigné ; trois libellés retouchés avant livraison (47d q2 et q4, 47e q2), sans changer les positions.
- Termes des fiches identiques au glossaire (graphie, transcription, définition) : 0 écart.
- `controle_site.py` : données de tout le site : 1 216 fiches de règles (plus les synthèses), 1 678 termes, erreurs 0, anomalies 0 ; rendu des 70 fiches du faṣl sal-01-13 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Rappel (jalon de la fin du Kitāb al-Ṣalāt)
Le faṣl sal-01-13 n'est pas terminé (segments 49 à 83 au plan) : le rappel de l'étape 2 (chargement des données par kitāb, `docs/etape2-chargement-par-kitab.md`) n'est pas encore dû.

## ÉTAT DU PROJET — 2026-12-17 (fin de l'unité 177)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 48 ✓ (70 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.71 | glossaire-p3.js v1.91 | sal-01-p35.js v35.1 (≈ 126 Ko)
Quiz : A 1 252 | B 1 252 | C 1 252 | D 1 252 ; dernière réponse : C
Anomalies : 1 201 ; prochain n° = 1202 ; alertes en attente : 6 (1132, 1146, 1182, 1184, 1193, 1194)
Prochaine unité : 178 = sal-01-13-49, -50, -50b, -50c, -51, -52, -53, -54 (8 fiches au plus ; Mawāhib, t. 2, p. 129–132, Shamela 569/679–682 ; al-Dardīr, t. 1, p. 344–346, Shamela 21604/343–345), à la suite dans sal-01-p35.js
Textes attendus : aucun (lecture sur Shamela)
```
