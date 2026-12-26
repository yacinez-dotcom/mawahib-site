# Rapport de vérification — unité 294 (2026-12-26) : les mines d'or et d'argent

**Unité :** fiches zak-01-06-01, -02, -02b, -03, -04, -05, -06 (7 fiches), à la suite dans `zak-01-p8.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 334–338 (Shamela 569, pages 884–888).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 486–488 (Shamela 21604, pages 485–487).
**Témoins :** al-Kharashī et al-ʿAdawī (91/561–563) ; al-Mawwāq (21611/920–924) ; ʿUlaysh (21614/600–602).

**Fichiers :**
- `data/lecons/zak/zak-01-p8.js` v1.4 (≈ 159 Ko) ;
- `data/glossaire-p3.js` v2.85 (4 termes : إِقْطَاع، صُلْح، عِرْق، تَصْفِيَة) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite294\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 52 fragments arabes cherchés par empreintes dans les pages lues : 50 trouvés ; 1 collé au « ص » suivant dans l'édition (« أَنَّ مَعْدِنَ غَيْرِ الْعَيْنِ لَا زَكَاةَ فِيهِ », 569/884), vérifié à la lecture ; 1 est une lecture proposée (« اخْتِيَارًا لِغَيْرِ عُذْرٍ », n° 1742). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction avant livraison** : 06 : un conseil de prudence, absent des textes, retiré de la règle pratique.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 01, 02, 02b, 03, 04, 05 ; **non tranché** pour 06.
   - **Rājiḥ** : 02b (ar-Rajrājī, « الصَّحِيحُ »), 05 (al-ʿAdawī, al-Dasūqī, « الْمُعْتَمَدُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 03 (sens de « تَرَاخَى »), 05 (additionner).
   - **Hukm** : `wajib` 5, `mubah` 2 (02b, 04).
4. **Divergences notables** :
   - 01 : faut-il être musulman et libre pour devoir la zakât d'une mine ;
   - 02 : la mine dans la terre d'une personne ; la terre quittée par ses habitants musulmans ;
   - 04 : deux mines exploitées en même temps ; un second filon apparu avant la fin du premier ;
   - 05 : ajouter une somme possédée depuis un an ;
   - 06 : dès l'extraction, ou après la purification.
5. **Point à surveiller** : 04. Al-Dasūqī et ʿUlaysh attribuent à al-Ḥaṭṭāb l'addition des deux filons ; dans l'édition lue, al-Ḥaṭṭāb ne le dit pas ainsi. La fiche signale l'écart et suit l'avis retenu d'après al-Dasūqī.
6. **Calculs** relus : 24/40 = 0,6 ; 9 + 12 = 21 ; 12 + 12 = 24 ; 12 + 9 = 21 ; 22 − 3 = 19 ; 12 + 10 = 22.

## Anomalies n° 1740 à 1744

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1740 | 02b | Al-Dasūqī (21604/486) : « وَمَفْهُومُ مَمْلُوكَةٍ إلَى مَا وُجِدَ ». | **Corrigé** d'après al-ʿAdawī (91/562) : « أَنَّ مَا وُجِدَ ». |
| 1741 | 03 | Al-Dardīr (21604/487) : « وَانْفِصَالُ الْعِرْقِ دُونَ الْعَمَلِ ». | **Corrigé** d'après al-Kharashī : « وَاتِّصَالُ الْعِرْقِ ». |
| 1742 | 03 | Mawāhib (569/886) : « فَإِنْ انْقَطَعَ اخْتِيَارُ الْغَيْرِ عُذِرَ ». | **Lecture proposée** d'après le sens : « اخْتِيَارًا لِغَيْرِ عُذْرٍ ». |
| 1743 | 04 | ʿUlaysh (21614/601) : « (وَ) يُضَمُّ (عِرْقٌ) », sans négation. | **Corrigé** d'après al-Dardīr : « وَلَا يُضَمُّ ». |
| 1744 | 04 | Mawāhib (569/887) : « إنْ أَبَانَ الزَّرْعُ وَاحِدٌ ». | **Lecture proposée** d'après le sens : « أَنَّ إبَّانَ الزَّرْعِ وَاحِدٌ ». |

Total : dernier n° 1744 (n° 1717 annulé), soit 1 743 anomalies ; prochain n° = 1745. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p8.js, glossaire-p3.js : OK. `verif.js` : 2 066 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 2 004 | B 2 004 | C 2 004 | D 2 004. Unité 294 : 28 questions, 7 par position ; première réponse : A (la dernière de l'unité 292 était C) ; dernière : D ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 940 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 fiches de l'unité : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 04 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 295 = zak-01-06-07, -08, -09, -10, -11, -11b, -12, -13 (8 fiches : confier l'exploitation, la pépite, le trésor enfoui), dans une nouvelle partie `zak-01-p9.js` (à ajouter au manifeste ; `zak-01-p8.js`, ≈ 159 Ko, à figer pour rester sous 200 Ko). Sources : Mawāhib t. 2, p. 338–340 (Shamela 569/888–890) ; al-Dardīr / al-Dasūqī t. 1, p. 488–490 (21604/487–489) ; al-Kharashī à partir de 91/563 ; al-Mawwāq à partir de 21611/924 ; ʿUlaysh à partir de 21614/602.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 294)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -05 ✓ | zak-01-06 : 7 fiches sur 22
Données : plan-p3.js v1.17 | manifeste.js v1.97 | glossaire-p3.js v2.85 | zak-01-p1 à -p7 figés | zak-01-p8.js v1.4
Quiz : A 2 004 | B 2 004 | C 2 004 | D 2 004 ; dernière réponse : D
Anomalies : dernier n° 1744 (n° 1717 annulé) ; prochain n° = 1745 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 295 = zak-01-06-07 à -13 (8 fiches), Mawāhib t. 2, p. 338–340
Textes attendus : aucun (lecture sur Shamela)
```
