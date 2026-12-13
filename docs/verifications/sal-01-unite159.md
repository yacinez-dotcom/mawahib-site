# Rapport de vérification — unité 159 (2026-12-13) : les mosquées de Médine et de La Mecque, les tarāwīḥ

**Unité :** fiches sal-01-11-05d, -05e, -06, -07, -07b, -08, -08b, -09, dans une nouvelle partie `sal-01-p29.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 69–71 (Shamela 569, pages 619–621).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 314–315 (Shamela 21604, pages 313–314).
**Témoins :** al-Kharashī et al-ʿAdawī (91/360–363) ; al-Mawwāq (21611/558–560) ; Ibn Rushd, ʿAbd al-Ḥaqq, Sanad, al-Jazūlī, Abū l-Ḥasan, al-Ubbī, Zarrūq, cités par al-Ḥaṭṭāb.
**Fichiers :** `data/lecons/sal/sal-01-p29.js` v29.0 (nouveau, ≈ 52 Ko ; `sal-01-p28.js` v28.2 figé à ≈ 142 Ko, car l'ajout l'aurait porté à ≈ 193 Ko) ; `data/manifeste.js` v1.65 (charge sal-01-p29.js) ; `data/glossaire-p3.js` v1.74 (4 termes : مُصَلًّى, آفَاقِيّ, التَّرَاوِيح, الْخَتْم). Inchangés : plan-p2.js v1.12, le code.
**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite159\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : aucune alerte non résolue ne s'ajoute ; 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 99 fragments arabes ; 97 trouvés dans les pages lues (569/616–621 ; sharḥ et ḥāshiya 21604/312–315 ; al-Kharashī et al-ʿAdawī 91/360–363 ; al-Mawwāq 21611/558–560). Les 2 autres sont le titre du bāb et celui du faṣl dans l'en-tête du fichier, non des citations. Citations vocalisées d'après le texte de la source.
2. **Attributions** : chaque citation a été cherchée séparément dans les six textes. Corrections avant livraison :
   - 05e : la phrase de Mālik chez al-Mawwāq porte « مُصَلَّى - صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ - » sans « النَّبِيِّ » ; citation réduite à « أَحَبُّ مَوْضِعٍ إلَيَّ مِنْ مَسْجِدِهِ لِلنَّفْلِ ».
   - 09 : « أَيْ عَمَلِ الصَّحَابَةِ وَالتَّابِعِينَ » (al-Dasūqī) est coupé par un changement de page ; citation réduite à « أَيْ عَمَلِ الصَّحَابَةِ ».
   - Les citations d'al-Dardīr commencent après le « وَ » du matn, qu'il met à part.
3. **Statuts** :
   - 05e : Ibn ʿArafa (par al-Kharashī) `qawl`.
   - 07 : Abū ʿUmar (sunna) `qawl`.
   - 07b : al-Masnāwī `qawl`.
   - 09 : al-Lakhmī (onze rakʿa) `qawl`.
   - Les autres avis : `non_precise`.
   - Muʿtamad confirmé pour les huit fiches.
   - Tarjīḥ d'al-Ḥaṭṭāb, en 06 seulement : le ṭawāf suffit comme salutation (« وَهَذَا بَيِّنٌ لَا إشْكَالَ فِيهِ »).
   - Hukm : `mandub`, sauf 08b `mubah`.
4. **Divergences notables** :
   - 05e : **divergence** sur le lieu de prière du Prophète (Ibn al-Qāsim : la colonne / Mālik : inconnu).
   - 06 : **divergence** sur celui qui ne veut pas faire le ṭawāf (al-Ḥaṭṭāb : l'arrivant et les autres / al-Dardīr : l'āfāqī et le Mecquois / al-Kharashī d'après Ibn Rushd et ʿIyāḍ) ; la salutation est-elle le ṭawāf ou les deux rakʿa qui le suivent ?
   - 07 : rang des tarāwīḥ (al-Bisāṭī et Sālim / Bahrām).
   - 07b : **divergence** sur « même en groupe » (al-Dardīr / al-Masnāwī).
   - 09 : **divergence** sur le nombre à préférer (Mālik : pas moins de 39 / al-Dardīr : 23 / al-Lakhmī : 11) ; date du passage à 39 (ʿUmar b. ʿAbd al-ʿAzīz / après al-Ḥarra).
5. **Langue** : titres et matn identiques au plan (8 sur 8). Termes : 4 nouveaux ; repris du glossaire tels quels : تَحِيَّةُ الْمَسْجِدِ, رَوَاتِب, طَوَاف, قِيَامُ رَمَضَانَ, رِيَاء, عُرْف, خِلَافُ الْأَوْلَى, رَكْعَة.
6. **Compréhension** : 06 sépare, dans la règle pratique, le visiteur et l'habitant de La Mecque ; 07b donne les trois conditions ; 09 explique pourquoi 36 et 39 désignent le même compte.

## Anomalie n° 1173 (unité 158) — précisée
La variante « تِسْعًا » / « سِتًّا » (fiche 09) n'est pas une divergence. Al-Kharashī et al-Mawwāq lisent « تِسْعًا », al-Dardīr et le Mukhtaṣar seul « سِتًّا ». Al-Dardīr compte 36 « بِغَيْرِ الشَّفْعِ وَالْوَتْرِ » ; al-Kharashī, 36 rakʿa « وَالْوِتْرُ بِثَلَاثٍ ». Les autres variantes du n° 1173 restent sans effet sur le sens. Statut : Précisé.

Total : 1 173 (aucune nouvelle anomalie). Non résolus : inchangés (50, dont 8 alertes en attente : 1126, 1128, 1132, 1133, 1138, 1140, 1141, 1146).

## Contrôles techniques
- `node --check` : sal-01-p29.js v29.0, manifeste.js v1.65, glossaire-p3.js v1.74 : OK.
- `verif.js` (glossaires et p29) : 8 fiches, A 8 | B 8 | C 8 | D 8, 1 599 termes, erreurs 0, doublons 0.
- `quizstat.js` (cours) : A 1 113 | B 1 113 | C 1 113 | D 1 113 ; première réponse de l'unité A (fin 158 : B) ; aucune position répétée, jonctions comprises (p22 à p29) ; dernière réponse : C ; chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; une erreur corrigée : en 05d, la bonne réponse de la question 4 désignait le mauvais choix.
- Recherche des fragments : 97 sur 97 citations.
- `controle_site.py` (tout le site) : données 1 081 fiches de règles (plus les synthèses), 1 599 termes, erreurs 0, anomalies 0 ; rendu 1 104 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-13 (fin de l'unité 159)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -10 ✓ | sal-01-11 : 16 fiches vérifiées sur 45 (01 à 09)
Données : plan-p2.js v1.12 | manifeste.js v1.65 | glossaire-p3.js v1.74 | sal-01-p28.js v28.2 (figé) | sal-01-p29.js v29.0 (≈ 52 Ko)
Quiz : A 1 113 | B 1 113 | C 1 113 | D 1 113 ; dernière réponse : C
Anomalies : 1 173 ; prochain n° = 1174
Prochaine unité : 160 = sal-01-11-09b, -10, -10b, -11, -12, -13, -14, -14b (Mawāhib, t. 2, p. 71–73, Shamela 569/621–623 ; al-Dardīr, t. 1, p. 315–316, Shamela 21604/314–315)
Textes attendus : aucun (lecture sur Shamela)
```
