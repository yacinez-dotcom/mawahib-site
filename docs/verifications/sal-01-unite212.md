# Rapport de vérification — unité 212 (2026-12-24) : la prière de la peur, quand et comment former deux groupes

**Unité :** fiches sal-01-17-01, -01b, -02, -02b, -02c, -03, -04, -04b, à la suite dans `sal-01-p43.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 185–186 (Shamela 569, pages 735–736) : lemmes 01, 02, 03 et 04 ; 01b, 02b, 02c et 04b sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 391–392 (Shamela 21604, pages 390–391).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/447–448) ;
- al-Mawwāq (21611/709–710) ;
- ʿUlaysh (21614/442–443) ;
- al-Dhakhīra d'al-Qarāfī, citée par al-Ḥaṭṭāb (1717/818–824).

**Fichiers :**
- `data/lecons/sal/sal-01-p43.js` v43.2 (≈ 109 Ko) ;
- `data/glossaire-p3.js` v2.21, avec 4 termes (قِتَالٌ جَائِزٌ, حِرَاسَة, وِجَاه, تَخْلِيط) ;
- inchangés : plan-p3.js v1.0, manifeste.js v1.80, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite212\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont résolues.

## Contrôles
1. **Traçabilité** : 58 fragments arabes contrôlés par empreintes, livre par livre. 56 retrouvés directement. Les 2 autres :
   - « وَهُوَ ظَاهِرٌ إذَا خَافَ التَّخْلِيطَ » : lu dans Mawāhib (569/736), dernier mot collé au suivant ;
   - « وَالْإِقَامَةُ » : c'est la leçon proposée au n° 1299, non une citation.
2. **Attributions** : chaque citation se trouve dans le livre auquel la fiche l'attribue. Deux corrections à la relecture :
   - 02 : le sermon doit être entendu par douze hommes au moins de chaque groupe, et non par tous ;
   - 02b : une déduction (« à plus forte raison ») remplacée par ce que dit al-Kharashī.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 01b, pour la condition seulement, al-Dasūqī ne tranchant pas sur l'heure.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 03 et 04.
   - **Hukm** : `sunna` pour 01, 01b, 02, 02b, 03 et 04b ; `mubah` pour 02c (prier sur sa monture) ; `wajib` pour 04.
4. **Divergence notable** : 01, le statut (ni sunna ni obligation selon Sanad, cité par al-Ḥaṭṭāb ; sunna selon al-Dardīr et les autres).
5. **Langue** : titres, titres arabes et matn repris du plan par script (8 sur 8) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1298 et 1299

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1298 | 01 | Mawāhib (569/735), sur plusieurs navires : « وَإِنْ أَمِنُوا؛ صَلَّوْا بِإِمَامٍ وَاحِدٍ », peu clair. | **Précisé** d'après al-Dhakhīra (1717/824) : un seul imam est permis si prier ainsi ne les met pas en danger. |
| 1299 | 04b | Al-Dasūqī (21604/391) : « وَالْإِمَامَةُ سُنَّةٌ », en expliquant l'appel et l'iqāma. | **Corrigé** en « وَالْإِقَامَةُ », d'après « شب » cité par al-ʿAdawī (91/448). |

Total : 1 299 ; prochain n° = 1300. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p43.js, glossaire-p3.js : OK.
- `verif.js` : p43 (22 fiches, synthèse comprise), 1 820 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 473 | B 1 473 | C 1 473 | D 1 473.
  - Unité 212 (32 questions) : 8 par position ; première réponse : C (la dernière de l'unité 210 était B) ; aucune position répétée ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 429 fiches de règles, erreurs 0, anomalies 0 ; rendu des 8 fiches : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`. Les fiches 01b, 02 et 03 renvoient aux fiches 08, 08b, 08c et 13, qui restent à écrire.

## Suite
Prochaine unité : 213 = sal-01-17-05, -06, -07, -07b, -07c et -08 (6 fiches : le déroulement avec les deux groupes ; prier avec deux imams ou seul). Sources : Mawāhib t. 2, p. 186–187 (Shamela 569/736–737) ; al-Dardīr / al-Dasūqī t. 1, p. 392–393 (Shamela 21604/391–392) ; al-Kharashī 91/448–449 ; al-Mawwāq 21611/709–712 ; ʿUlaysh 21614/443–444. À la suite dans `sal-01-p43.js`.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 212)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -16 ✓ | sal-01-17 : 01 à 04b ✓ (8 fiches sur 27)
Données : plan-p3.js v1.0 | manifeste.js v1.80 | glossaire-p3.js v2.21 | sal-01-p43.js v43.2 (≈ 109 Ko)
Quiz : A 1 473 | B 1 473 | C 1 473 | D 1 473 ; dernière réponse : A
Anomalies : 1 299 ; prochain n° = 1300 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 213 = sal-01-17-05 à -08 (6 fiches), Mawāhib t. 2, p. 186–187 ; al-Dardīr t. 1, p. 392–393
Textes attendus : aucun (lecture sur Shamela)
```
