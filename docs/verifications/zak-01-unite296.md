# Rapport de vérification — unité 296 (2026-12-26) : la tombe ancienne, à qui va le trésor, l'objet trouvé, la mer

**Unité :** fiches zak-01-06-14, -14b, -15, -16, -17, -18, -19 (7 fiches), à la suite dans `zak-01-p9.js`. Dernières fiches du faṣl zak-01-06 (22 sur 22).
**Source :** Mawāhib al-Jalīl, t. 2, p. 340–342 (Shamela 569, pages 890–892). Le segment 14b est sans « ص », mais commenté par al-Ḥaṭṭāb.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 490–492 (Shamela 21604, pages 489–491).
**Témoins :** al-Kharashī et al-ʿAdawī (91/564–566) ; al-Mawwāq (21611/925–928) ; ʿUlaysh (21614/604–605).

**Fichiers :**
- `data/lecons/zak/zak-01-p9.js` v1.1 (≈ 84 Ko) ;
- `data/glossaire-p3.js` v2.87 (1 terme : عَنْبَر) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite296\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit dans cette unité : 8 alertes en attente (seuil : plus de 8). L'audit de fin de faṣl est prévu avec la synthèse (unité 297).

## Contrôles
1. **Traçabilité** : 52 fragments arabes cherchés par empreintes dans les pages lues : 50 trouvés ; 2 sont des lectures corrigées, absentes des textes par définition (« لِفَيَافِي الْعَرَبِ », n° 1753 ; « مَعْطُوبًا », n° 1756). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; en 17, il s'écarte de la lettre de Khalīl, et al-Dasūqī rapporte une contestation (ar-Rammāṣī).
   - **Mashhūr** : 14 (al-Dasūqī, ʿUlaysh), 16 (al-Kharashī), 17 (al-Dasūqī, pour le maître de maison venu de l'extérieur), 18 (Sanad, par al-Ḥaṭṭāb).
   - **Rājiḥ** : 14b (al-Lakhmī, « أَصْوَبُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `makruh` 1 (14), `wajib` 3 (14b, 16, 18), `mubah` 3 (15, 17, 19).
3. **Divergences notables** :
   - 14 : Ashhab permet d'ouvrir la tombe ;
   - 14b : la terre vendue ; l'armée disparue ;
   - 17 : le trésor trouvé par un autre ; la maison achetée par quelqu'un de l'extérieur ;
   - 18 : le bien sans marque ;
   - 19 : le bien d'un non-musulman protégé ; le doute sur l'origine.
4. **Calculs** relus : 50/5 = 10 ; 10/5 = 2 ; 100/5 = 20 ; 40 − 8 = 32 ; 60/5 = 12, 60 − 12 = 48 ; 25 − 5 = 20 ; 40/5 = 8.

## Anomalies n° 1751 à 1756

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1751 | 14 | Al-Kharashī (91/565) : « تَتَابُعُ الْمَطَالِبِ » ; « كَفِعْلِ بِخَوَرٍ ». | **Précisé** par le sens : « تَتَبُّعُ » ; **corrigé** d'après al-Dasūqī : « بَخُورٍ ». |
| 1752 | 14b | Al-Dasūqī (21604/489) : « هَلْ يَكُونُ لَهُ أَوَّلُهُمْ ». | **Corrigé** d'après al-ʿAdawī : « لَهُ أَوْ لَهُمْ ». |
| 1753 | 15 | Al-ʿAdawī (91/565) : « لِفَيَافِي الْفَرْقُ ». | **Corrigé** d'après al-Kharashī : « لِفَيَافِي الْعَرَبِ ». |
| 1754 | 18 | Mawāhib (569/890) : « وَقَالَ ابْنُ رُشْدٍ », puis « كَلَامُ ابْنِ رَاشِدٍ ». | **Précisé** : un seul auteur, sans doute Ibn Rāshid. |
| 1755 | 19 | Mawāhib (569/891) : « وَلِمُشْرِكٍ لُقَطَةُ الْإِمَامِ ». | **Corrigé** d'après al-Mawwāq : « نَظَرَ فِيهِ الْإِمَامُ ». |
| 1756 | 19 | Al-Dasūqī (21604/491) : « لِكَوْنِهِ مَعْطُوفًا ». | **Corrigé** d'après ʿUlaysh : « مَعْطُوبًا ». |

Total : dernier n° 1756 (n° 1717 annulé), soit 1 755 anomalies ; prochain n° = 1757. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p9.js, glossaire-p3.js : OK. `verif.js` : 2 071 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 2 019 | B 2 019 | C 2 019 | D 2 019. Unité 296 : 28 questions, 7 par position ; première réponse : B (la dernière de l'unité 295 était D) ; dernière : D ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 955 fiches chargées, erreurs 0, anomalies 0 ; rendu des 22 fiches du faṣl zak-01-06 : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 19 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`. Le faṣl zak-01-06 a toutes ses fiches ; il reste sa synthèse.

## Suite
Prochaine unité : 297 = synthèse `zak-01-06-syn` et audit de fin de faṣl. Ensuite : 298 = squelette de zak-01-07, à qui l'on donne la zakât et comment (Mawāhib t. 2, p. 342–364, Shamela 569/892–914).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 296)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -05 ✓ | zak-01-06 : 22 fiches sur 22, synthèse à faire
Données : plan-p3.js v1.17 | manifeste.js v1.98 | glossaire-p3.js v2.87 | zak-01-p1 à -p8 figés | zak-01-p9.js v1.1
Quiz : A 2 019 | B 2 019 | C 2 019 | D 2 019 ; dernière réponse : D
Anomalies : dernier n° 1756 (n° 1717 annulé) ; prochain n° = 1757 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 297 = zak-01-06-syn et audit de fin de faṣl
Textes attendus : aucun (lecture sur Shamela)
```
