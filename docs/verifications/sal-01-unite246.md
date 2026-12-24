# Rapport de vérification — unité 246 (2026-12-24) : les funérailles (la terre plutôt que le cercueil, les actes permis)

**Unité :** fiches sal-01-21-68, -69, -70, -71, -71b, -72, -72b, -73 (8 fiches), dans une nouvelle partie, `sal-01-p50.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 234–235 (Shamela 569, pages 784–785). Les segments 71b et 72b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 419–421 (Shamela 21604, pages 418–420).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/485–487) ;
- al-Mawwāq (21611/765, 780–782) ;
- ʿUlaysh (21614/491–493) ;
- at-Tawḍīḥ (14442/624–625, 634, 639–641, 644, 667).

**Fichiers :**
- `data/lecons/sal/sal-01-p50.js` v50.0 (nouveau, ≈ 47 Ko) ;
- `data/manifeste.js` v1.87 (ajout de `sal-01-p50.js`) ;
- `data/glossaire-p3.js` v2.45 (5 termes : « تَابُوت », « سَنُّ التُّرَابِ », « رَضِيعَة », « زَعْفَرَان », « وَرْس ») ;
- inchangés : plan-p3.js v1.6, sal-01-p49.js v49.3, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite246\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les huit anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 59 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 58 sont trouvés, dans le livre annoncé ; le dernier, « بِلَا دَلْكٍ » (71b), est une lecture proposée, signalée en alerte (n° 1435).
2. **Attributions** : corrections à la relecture :
   - 68 : la remarque sur « sunna » est comprise comme étant d'al-Ubbī ; l'incertitude est signalée en alerte ;
   - 69 : « un homme est lavé par des hommes » oubliait l'épouse et les proches parentes ; reformulé ;
   - 70 : l'exemple et un choix du quiz oubliaient le proche parent, qui peut laver faute de femme (fiche 16) ; corrigés ;
   - 73 : le commentaire de l'ʿUtbiyya, cité sans nom d'auteur, n'est attribué à personne.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 71b, le mot est chez al-ʿAdawī (prier sur eux).
   - **Mashhūr** : 72b (at-Tawḍīḥ) ; 73 (al-Ḥaṭṭāb).
   - **Rājiḥ** : 71b, « عَلَى الْأَصَحِّ » (al-Dardīr).
   - **Shādh** : 72b, quatre porteurs (at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces passages.
   - **Hukm** : `mandub` pour 68 ; `mubah` pour les sept autres.
4. **Divergences notables** :
   - 70 : l'accord annoncé par al-Ḥaṭṭāb et al-Dasūqī n'est pas entier : al-Mawwāq cite Ibn al-Qāsim qui refuse « même toute petite ».
   - 71b : prier sur un mort ni lavé ni purifié par la terre : oui (al-Laqānī, retenu) ; non (al-Ujhūrī).
   - 72 : safran et wars : permis ; déconseillés d'après Sanad.
   - 73 : Ibn Ḥabīb déconseille la sortie des femmes dans tous les cas ; Khalīl l'approuve dans at-Tawḍīḥ.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire, sauf « دَلْك » (71b), que le glossaire définit pour la chaussure.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1431 à 1438

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1431 | 68 | Mawāhib (569/784) : « وَصِيَّةُ عُمَرَ وَبِهَذِهِ ». | **Corrigé** : « عَمْرٍو بِهَذِهِ », ʿAmr ibn al-ʿĀṣ, d'après le début du passage et al-Mawwāq. |
| 1432 | 69 | Mawāhib (569/784), version d'Ibn Wahb : « ابْنَ سَبْعٍ ». | **Corrigé** d'après al-Mawwāq et at-Tawḍīḥ : neuf. |
| 1433 | 69 | « مَا لَمْ يُؤْمَرْ مِثْلُهُ … » : d'Ashhab (al-Ḥaṭṭāb) ou d'Ibn al-ʿArabī (al-Kharashī). | **Précisé** : la fiche suit al-Ḥaṭṭāb, qui cite Ibn Yūnus. |
| 1434 | 70 | Al-Kharashī (91/486) et at-Tawḍīḥ attribuent l'interdiction à la Mudawwana ; al-ʿAdawī le conteste. | **Précisé** : attribution non reprise. |
| 1435 | 71b | Al-Dasūqī (21604/419) : « بِلَا ذَلِكَ ». | **Corrigé** d'après le sens : « بِلَا دَلْكٍ ». |
| 1436 | 72 | Al-Dasūqī (21604/419) : « بِمَعْنَى الْخِلَافِ الْأَوْلَى ». | **Corrigé** : « خِلَافِ الْأَوْلَى », d'après l'emploi d'al-Dardīr. |
| 1437 | 72b | Al-Kharashī (91/486) : Ibn al-Ḥājib donnerait les quatre porteurs pour mashhūr. | **Corrigé** d'après al-Dasūqī et le texte d'Ibn al-Ḥājib : c'est l'inverse. |
| 1438 | 73 | Mawāhib (569/785) : « وَرَائِعَةٌ قَدِرَةٌ », puis « الرَّائِعَةُ الْقُدْرَةِ ». | **Précisé** : le sens suit la seconde forme ; sans témoin. |

Total : 1 438 ; prochain n° = 1439. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p50.js, glossaire-p3.js, manifeste.js : OK.
- `verif.js` : 1 902 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 685 | B 1 685 | C 1 685 | D 1 685.
  - Unité 246 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 245 était A) ; aucune position répétée de suite ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 633 fiches, erreurs 0, anomalies 0 ; rendu des 104 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. La nouvelle partie est bien chargée par le manifeste.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 247 = sal-01-21-74, -75, -76, -77, -77b, -78, -78b, -79 (8 fiches : arriver avant le convoi, transporter le défunt, pleurer, plusieurs défunts, visiter les tombes). Sources : Mawāhib t. 2, p. 235–237 (Shamela 569/785–787) ; al-Dardīr / al-Dasūqī t. 1, p. 421–422 (Shamela 21604/420–421) ; al-Kharashī à partir de 91/487 ; al-Mawwāq à partir de 21611/782 ; ʿUlaysh à partir de 21614/493 ; at-Tawḍīḥ 14442/642 et suite. À la suite dans `sal-01-p50.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 246)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 73 ✓ (104 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.87 | glossaire-p3.js v2.45 | sal-01-p50.js v50.0
Quiz : A 1 685 | B 1 685 | C 1 685 | D 1 685 ; dernière réponse : C
Anomalies : 1 438 ; prochain n° = 1439 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 247 = sal-01-21-74 à -79 (8 fiches), Mawāhib t. 2, p. 235–237 ; al-Dardīr t. 1, p. 421–422
Textes attendus : aucun (lecture sur Shamela)
```
