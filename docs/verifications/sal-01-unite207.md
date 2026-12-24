# Rapport de vérification — unité 207 (2026-12-24) : sal-01-16-39 à -43 (la prière du vendredi : le voyage ce jour-là, se taire pendant le sermon)

**Unité :** fiches sal-01-16-39, -40, -41, -42, -42b, -42c, -42d et -43, à la suite dans `sal-01-p42.js`. La fiche 43 (faire signe à celui qui parle) complète 42d ; elle a été jointe à l'unité, qui reste à 8 fiches.
**Source :** Mawāhib al-Jalīl, t. 2, p. 178–179 (Shamela 569, pages 728–729) : lemmes 39, 40, 41, 42 et 43 ; 42b, 42c et 42d sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 387–388 (Shamela 21604, pages 386–387).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/442–443) ;
- al-Mawwāq (21611/698–700) ;
- ʿUlaysh (21614/435–437).

**Fichiers :**
- `data/lecons/sal/sal-01-p42.js` v42.2 (≈ 118 Ko) ;
- `data/glossaire-p3.js` v2.17, avec 2 termes (رَدُّ السَّلَامِ, حَصْبٌ) ;
- inchangés : plan-p2.js v1.19, manifeste.js v1.78, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite207\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Une anomalie nouvelle (n° 1284), corrigée.

## Contrôles
1. **Traçabilité** : 56 fragments arabes contrôlés dans les pages citées. Premier passage : 2 manquants, dus à un mot collé au suivant dans Shamela ; citations raccourcies, puis retrouvées. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages, et une précision sans source (dans une définition) a été retirée.
2. **Attributions** :
   - 39 : ʿAlī ibn Ziyād et Ibn Wahb d'après Mālik, par al-Dasūqī ; al-Lakhmī, par al-ʿAdawī ; Ibn Rushd (l'Aïd), par al-Ḥaṭṭāb.
   - 40 : Ibn Rushd, Mālik, al-Māzarī et aṭ-Ṭaḥāwī, par al-Ḥaṭṭāb.
   - 41 : at-Tawḍīḥ et la Mudawwana, par al-Ḥaṭṭāb ; Ibn ʿArafa et Ibn al-Qāsim, par al-Mawwāq.
   - 42 : Ibn al-Mawwāz, Muṭarrif, Ibn al-Mājishūn et Ibn Rushd, par al-Ḥaṭṭāb ; Mālik, par al-Mawwāq ; Ibn Nāfiʿ, par al-Dasūqī.
   - 42b : Ibn Ḥabīb, al-Lakhmī et Mālik, par al-Mawwāq.
   - 42c : Ibn ʿAbd al-Barr et Ibn ʿArafa, par al-Mawwāq ; Ibn Hārūn, par al-Dasūqī.
   - 42d : Mālik et ʿĪsā ibn Dīnār, par al-Mawwāq ; le hadith, par ʿUlaysh.
   - 43 : al-Bājī, al-Mabsūṭ et Sanad, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 42, **non tranché** pour les rues qui touchent la mosquée. L'alerte n'est pas bloquante : la règle donne la conduite la plus sûre et dit qu'elle est discutée.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 39 (sur l'Aïd), 41 et 42.
   - **Hukm** : `haram` pour 39 (départ après le déclin du soleil), 40, 41, 42, 42c, 42d et 43 ; `mubah` pour 42b.
4. **Divergences notables** :
   - 41 : parler pendant l'invocation finale du sermon.
   - 42 : se taire hors de la mosquée et de sa cour.
   - 43 : faire signe à celui qui parle.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalie n° 1284

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1284 | 41 | Al-Dasūqī (21604/386) : « لِأَنَّهُ بَدَلٌ مِنْ خُطْبَتَيْهِ », alors qu'il vient d'en faire une qualification et veut écarter le « substitut ». | **Corrigé** : lire « لَا أَنَّهُ بَدَلٌ », d'après la phrase et al-ʿAdawī (91/442). |

Total : 1 284 ; prochain n° = 1285. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p42.js, glossaire-p3.js : OK.
- `verif.js` (glossaires et p42) : 24 fiches, 1 797 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 443 | B 1 443 | C 1 443 | D 1 443.
  - Unité 207 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 206 était C) ; aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 401 fiches de règles, erreurs 0, anomalies 0 ; rendu des 76 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 208 = fiches sal-01-16-44 et suivantes (commencer une prière une fois l'imam sorti, ne pas interrompre celle déjà commencée, les ventes annulées à l'heure de la prière), à la suite dans `sal-01-p42.js` (≈ 118 Ko ; ouvrir p43 si la partie devait dépasser ≈ 170 Ko). Sources : Mawāhib t. 2, p. 179 et suivantes (Shamela 569/729 et suivantes) ; al-Dardīr / al-Dasūqī t. 1, p. 388 et suivantes (Shamela 21604/387 et suivantes) ; al-Kharashī 91/443 ; al-Mawwāq 21611/700 ; ʿUlaysh 21614/437.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 207)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 43 ✓ (76 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.78 | glossaire-p3.js v2.17 | sal-01-p42.js v42.2 (≈ 118 Ko)
Quiz : A 1 443 | B 1 443 | C 1 443 | D 1 443 ; dernière réponse : C
Anomalies : 1 284 ; prochain n° = 1285 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 208 = sal-01-16-44 et suivantes, Mawāhib t. 2, p. 179 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
