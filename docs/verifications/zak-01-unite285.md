# Rapport de vérification — unité 285 (2026-12-26) : l'objet détruit, les deux marchands, les dettes des clients, le stock

**Unité :** fiches zak-01-05-05b, -06, -07, -07b, -08, -09, -09b (7 fiches), dans une nouvelle partie, `zak-01-p7.js` (`zak-01-p6.js` aurait dépassé 200 Ko).
**Source :** Mawāhib al-Jalīl, t. 2, p. 321–323 (Shamela 569, pages 871–873). Les segments 05b, 07b et 09b sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 473–475 (Shamela 21604, pages 472–474).
**Témoins :** al-Kharashī et al-ʿAdawī (91/550–551) ; al-Mawwāq (21611/901–905) ; ʿUlaysh (21614/582–583).

**Fichiers :**
- `data/lecons/zak/zak-01-p7.js` v1.0 (nouveau, ≈ 42 Ko) ;
- `data/manifeste.js` v1.96 (ajout de `zak-01-p7.js`) ;
- `data/glossaire-p3.js` v2.78 (3 termes : سَلَم، تَقْوِيم، بَوَار) ;
- inchangés : le code, le plan ; `zak-01-p6.js` figé en v1.3.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite285\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 47 fragments arabes cherchés par empreintes dans les pages lues : 46 trouvés ; 1 est une lecture proposée (« وَفِي كَثْرَةِ الْفَوَائِدِ », n° 1681). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
   - **Mashhūr** : 08 (estimer la denrée payée d'avance), 09 (estimer ce qui ne se vend plus), 09b (dette que l'on n'espère plus).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun retenu ; en 09, son avis sur l'obligation d'estimer est donné en remarque.
   - **Hukm** : `wajib` 6, `mubah` 1 (09b).
3. **Divergences notables** :
   - 07 : l'artisan qui vend ce qu'il fabrique (Ibn Lubb, ash-Shāṭibī ; accord proposé par al-Dasūqī) ;
   - 08 : la denrée payée d'avance (al-Ibyānī, Abū ʿImrān) ;
   - 09 : la moitié du stock ou plus ne se vend plus (al-Lakhmī, Ibn Yūnus, Ibn Bashīr).
4. **Calculs** relus, au quarantième : 30 : 0,75 ; 12 + 10 = 22 : 0,55 ; 14 + 6 + 40 = 60 : 1,5 ; 8 + 60 + 12 = 80 : 2 ; 27 + 33 = 60 : 1,5 ; 72 + 8 = 80 : 2 ; 32 + 8 = 40 : 1.

## Anomalies n° 1680 à 1686

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1680 | 06 | Mawāhib (569/871), Ibn Farḥūn : « دُونَ نِصَابٍ دُونَ ضَمٍّ إلَى مَا يُقْبَضُ بَعْدَهُ ». | **Corrigé** par la suite de la page (al-Muqaddimāt) : on l'ajoute. |
| 1681 | 06 | Mawāhib (569/872), Saḥnūn : « فَيَكْثُرُ كَثْرَةَ الْفَوَائِدِ ». | **Précisé** : « وَفِي كَثْرَةِ الْفَوَائِدِ », lecture proposée. |
| 1682 | 07 | Al-Dasūqī (21604/474) : « كَالْخَطَّاطِ ». | **Corrigé** d'après al-Ḥaṭṭāb et al-Kharashī : « كَالْحَنَّاطِ ». |
| 1683 | 07b | ʿUlaysh (21614/582) : « الْمَرْجُوَّ) خُلَاصَةً ». | **Précisé** par le sens : « خَلَاصُهُ ». |
| 1684 | 09 | Mawāhib (569/873), adh-Dhakhīra : « مَا يُبَاعُ بِالذَّهَبِ وَمَا يُبَاعُ غَالِبًا بِالْفِضَّةِ بِالْفِضَّةِ ». | **Précisé** d'après ash-Shāmil : il manque les mots sur l'or. |
| 1685 | 09 | Al-Mawwāq (21611/904) : « لَوْ بَارَ مَا بِيَدِ الْمُدِيرِ أَوْ أَكْثَرُ ». | **Corrigé** d'après al-Dasūqī : il manque « la moitié de ». |
| 1686 | 09 | ʿUlaysh (21614/583) : « إنْ تَمَّ الْحُلُولُ وَبَاعَ مِنْهَا بِنَقْدٍ وَإِنْ قَالَ ». | **Corrigé** par le sens : « الْحَوْلُ », « وَإِنْ قَلَّ ». |

Total : 1 686 ; prochain n° = 1687. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p7.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : 2 047 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 952 | B 1 952 | C 1 952 | D 1 952. Unité 285 : 28 questions, 7 par position ; première réponse : B (la dernière de l'unité 284 était A) ; dernière : C ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 890 fiches chargées, erreurs 0, anomalies 0 ; rendu des 15 fiches du faṣl zak-01-05 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 09 relue à l'écran. La nouvelle partie est bien chargée par le manifeste. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 286 = zak-01-05-10 à -12 (l'argent prêté par le marchand, sa date annuelle, l'écart entre estimation et vente, le changement d'intention, les deux commerces à la fois). Sources : Mawāhib t. 2, à partir de la p. 323 (Shamela 569/873) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 475 (21604/474) ; al-Kharashī à partir de 91/551 ; al-Mawwāq à partir de 21611/905 ; ʿUlaysh à partir de 21614/583. À la suite dans `zak-01-p7.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 285)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -04 ✓ | zak-01-05 : 15 fiches sur 58
Données : plan-p3.js v1.14 | manifeste.js v1.96 | glossaire-p3.js v2.78 | zak-01-p1 à -p6 figés | zak-01-p7.js v1.0
Quiz : A 1 952 | B 1 952 | C 1 952 | D 1 952 ; dernière réponse : C
Anomalies : 1 686 ; prochain n° = 1687 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 286 = zak-01-05-10 à -12, Mawāhib t. 2, à partir de la p. 323
Textes attendus : aucun (lecture sur Shamela)
```
