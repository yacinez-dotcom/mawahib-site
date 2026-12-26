# Rapport de vérification — unité 304 (2026-12-26) : les époux, l'or pour l'argent, le change, la frappe, les bijoux

**Unité :** fiches zak-01-07-22, -23, -24, -25, -26, -27, -28, -29 (8 fiches), à la suite dans `zak-01-p10.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 354–356 (Shamela 569, pages 904–906). Les huit segments ont un « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 499–500 (Shamela 21604, pages 498–499).
**Témoins :** al-Kharashī et al-ʿAdawī (91/575–576) ; al-Mawwāq (21611/945–947) ; ʿUlaysh (21614/615–617).

**Fichiers :**
- `data/lecons/zak/zak-01-p10.js` v1.3 (≈ 168 Ko) ; figé, l'unité suivante ouvre `zak-01-p11.js` ;
- `data/glossaire-p3.js` v2.93 (3 termes : وَرِق، صَرْف، سَبْك) ; ≈ 183 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite304\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 42 fragments arabes cherchés par empreintes dans les pages lues : 39 trouvés ; 2 sont collés au « ص » suivant dans le texte en ligne (24, 27 ; page 569/905), vérifiés à la lecture ; 1 est une lecture proposée (n° 1794). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 28 : une remarque de prudence, absente des textes, retirée ; 27 : l'avis d'al-Qābisī précisé d'après Ibn Yūnus (il parle d'un paiement en argent).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches (22 : par al-Dasūqī et ʿUlaysh, al-Dardīr citant les deux lectures).
   - **Mashhūr** : 23 (les pièces de cuivre, al-Dardīr ; les objets, Ibn ʿArafa), 24 (al-Māzarī, par al-Mawwāq).
   - **Rājiḥ** : 22 (Ibn al-Qaṣṣār), 28 (Ibn al-Kātib, al-Dardīr).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `makruh` 1 (22), `mubah` 3 (23, 27, 28), `wajib` 3 (24, 25, 26), `haram` 1 (29).
4. **Divergences notables** :
   - 22 : interdit ou déconseillé ; le père pauvre ;
   - 23 : objets et nourriture ; pièces de cuivre ;
   - 24 : le plancher d'Ibn Ḥabīb ;
   - 28 : le travail de l'orfèvre quand le métal change.
5. **Calculs** relus : 600 − 400 = 200 ; 3 × 13 = 39, 3 × 12 = 36 ; 2 × 12 = 24 ; 100/40 = 2,5 ; 400/40 = 10 ; 40/40 × 12 = 12, 50/40 × 12 = 15 ; 80/40 × 10 = 20.
6. **Limite signalée** : 23 à 26 et 29 : les textes ne disent rien des billets de banque.

## Anomalies n° 1794, 1795

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1794 | 22 | Al-Dasūqī (21604/498) : « لَكِنْ يَشْتَدُّ عَلَيْهِ ذَلِكَ », pour le père simplement gêné. | **Corrigé** par le sens : « لَا يَشْتَدُّ » ; la misère grave est le second état. |
| 1795 | 24 | Al-Dasūqī (21604/498) : « صَرْفُ وَقْتِ الْخَرَاجِ ». | **Corrigé** d'après al-Dardīr : « الْإِخْرَاجِ ». |

Total : dernier n° 1795 (n° 1717 annulé), soit 1 794 anomalies ; prochain n° = 1796. Non résolus : 53, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p10.js, glossaire-p3.js : OK. `verif.js` : 2 091 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Deux renvois visent des fiches à venir : 43 (dans 21), 36b (dans 23).
- `quizstat.js` (tout le cours) : A 2 066 | B 2 066 | C 2 066 | D 2 066. Unité 304 : 32 questions, 8 par position ; première réponse : C (la dernière de l'unité 303 était D) ; dernière : C ; aucune position répétée. Les 32 réponses désignées ont été relues.
- Contrôle du site : 2 000 fiches chargées, erreurs 0, anomalies 0 ; rendu des 45 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 305 = zak-01-07-30, -31, -31b, -31c, -32, -32b, -33 (7 fiches). Sources : Mawāhib t. 2, p. 356–358 (Shamela 569/906–908) ; al-Dardīr / al-Dasūqī t. 1, p. 500–501 (21604/499–500) ; al-Kharashī à partir de 91/576 ; al-Mawwāq à partir de 21611/947 ; ʿUlaysh à partir de 21614/617. Dans une nouvelle partie, `zak-01-p11.js` (manifeste à compléter).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 304)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 29 ✓ (45 fiches sur 70)
Données : plan-p3.js v1.19 | manifeste.js v1.99 | glossaire-p3.js v2.93 | zak-01-p1 à -p10 figés (p10 v1.3)
Quiz : A 2 066 | B 2 066 | C 2 066 | D 2 066 ; dernière réponse : C
Anomalies : dernier n° 1795 (n° 1717 annulé) ; prochain n° = 1796 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 305 = zak-01-07-30 à -33 (7 fiches), Mawāhib t. 2, p. 356–358, dans zak-01-p11.js
Textes attendus : aucun (lecture sur Shamela)
```
