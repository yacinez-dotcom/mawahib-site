# Rapport de vérification — unité 302 (2026-12-26) : l'endetté, ses conditions, le combattant et son équipement

**Unité :** fiches zak-01-07-15b, -16, -16b, -16c, -16d, -17, -17b (7 fiches), à la suite dans `zak-01-p10.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 351 (Shamela 569, page 901). Les segments 15b, 16b, 16c, 16d et 17b sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 496–497 (Shamela 21604, pages 495–496).
**Témoins :** al-Kharashī et al-ʿAdawī (91/572–573) ; al-Mawwāq (21611/939–941) ; ʿUlaysh (21614/612–613).

**Fichiers :**
- `data/lecons/zak/zak-01-p10.js` v1.1 (≈ 79 Ko) ;
- `data/glossaire-p3.js` v2.91 (2 termes : غَارِم، رِبَاط) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite302\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 37 fragments arabes cherchés par empreintes dans les pages lues : 36 trouvés (dont deux mots isolés de lectures proposées) ; 1 (16c, « مَا بِيَدِهِ ») est collé au mot suivant dans le texte en ligne, vérifié à la lecture. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 17b : l'exemple disait que le trésor public répare le rempart ; le texte dit seulement que la zakât ne le paie pas.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; en 17b, pour le riche et l'éclaireur ; pour les remparts et les navires, al-Dardīr suit Khalīl, mais l'avis contraire est dit plus juste par d'autres (al-Dasūqī) : la fiche le dit.
   - **Mashhūr** : 17b (le riche, al-Kharashī ; remparts et navires, Ibn Bashīr).
   - **Rājiḥ** : 16b (« عَلَى الْأَحْسَنِ », Ibn ʿAbd as-Salām) ; 17b (Ibn ʿAbd as-Salām, « هُوَ الصَّحِيحُ »).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 16.
   - **Hukm** : `mubah` 4 (15b, 16d, 17, 17b), `wajib` 3 (16, 16b, 16c).
4. **Divergences notables** :
   - 15b : la dette d'un mort ; le descendant de Hāshim endetté ;
   - 16b : à quoi s'applique le repentir ;
   - 16c : quelle maison laisse-t-on ;
   - 17b : remparts et navires.
5. **Calculs** relus : 3 000 − 1 000 = 2 000 ; 40 − 20 = 20 ; 50 − 30 = 20 ; 1 500 + 2 000 = 3 500, 5 000 − 3 500 = 1 500 ; 100 − 60 = 40 ≥ 30 ; 900 − 300 − 200 = 400.
6. **Sujet sensible** : 16d, 17 et 17b exposent un texte ancien sur les armées de l'autorité. Chaque fiche le dit dans la règle et en alerte, et précise qu'elle ne justifie pas l'envoi d'argent à un groupe armé.

## Anomalies n° 1788, 1789

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1788 | 16 | Al-Mawwāq (21611/939) : « وَدَيْنُ الْكَفَّارَةِ الزَّكَاةُ ». | **Corrigé** par le sens et d'après al-Dardīr : « كَالزَّكَاةِ ». |
| 1789 | 17b | Al-Mawwāq (21611/941) : « فِي مَعْنَى الْمُعَارَضَةِ ». | **Corrigé** par le sens : « الْمُعَاوَضَةِ ». |

Total : dernier n° 1789 (n° 1717 annulé), soit 1 788 anomalies ; prochain n° = 1790. Non résolus : 53, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p10.js, glossaire-p3.js : OK. `verif.js` : 2 086 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Un renvoi vise une fiche à venir : 19 (dans 16d).
- `quizstat.js` (tout le cours) : A 2 050 | B 2 050 | C 2 050 | D 2 050. Unité 302 : 28 questions, 7 par position ; première réponse : D (la dernière de l'unité 301 était C) ; dernière : C ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 984 fiches chargées, erreurs 0, anomalies 0 ; rendu des 29 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 303 = zak-01-07-18, -18b, -18c, -19, -19b, -20, -21, -21b (8 fiches). Sources : Mawāhib t. 2, p. 351–354 (Shamela 569/901–904) ; al-Dardīr / al-Dasūqī t. 1, p. 497–499 (21604/496–498) ; al-Kharashī à partir de 91/573 ; al-Mawwāq à partir de 21611/941 ; ʿUlaysh à partir de 21614/613. À la suite dans `zak-01-p10.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 302)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 17b ✓ (29 fiches sur 70)
Données : plan-p3.js v1.19 | manifeste.js v1.99 | glossaire-p3.js v2.91 | zak-01-p1 à -p9 figés | zak-01-p10.js v1.1
Quiz : A 2 050 | B 2 050 | C 2 050 | D 2 050 ; dernière réponse : C
Anomalies : dernier n° 1789 (n° 1717 annulé) ; prochain n° = 1790 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 303 = zak-01-07-18 à -21b (8 fiches), Mawāhib t. 2, p. 351–354
Textes attendus : aucun (lecture sur Shamela)
```
