# Rapport de vérification — unité 279 (2026-12-25) : squelette du faṣl zak-01-04, la zakât de l'argent prêté

**Unité :** squelette de zak-01-04 : 21 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 310–317 (Shamela 569, pages 860–867).
**Croisement :** al-Sharḥ al-kabīr, t. 1, p. 466–472 (Shamela 21604, pages 465–471).
**Témoins :** al-Kharashī (91/543–549) ; al-Mawwāq (21611/886–898) ; ʿUlaysh (21614/575–580) ; Mukhtaṣar seul (11355/81–82).

**Fichiers :**
- `data/plan-p3.js` v1.13 ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite279\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Squelette
- **Composition :** les 14 lemmes du « ص ». Le plan en annonçait 16 : les deux derniers (569/868) appartiennent au faṣl suivant.
  - Découpés : 01 (01, 01b), 13 (13, 13b), 14 (14, 14b, 14c).
  - 09 et 10 : deux lemmes, recoupés selon le sens (cadeau ou indemnité ; bien personnel vendu à crédit).
  - 3 segments sans « ص », pris dans le matn d'al-Dardīr : 10b, 10c, 13c.
- **Contenu :**
  - 01 à 04 : les quatre conditions : l'origine du prêt, le remboursement, en or ou en argent, le minimum ;
  - 05 à 07 : ce qui complète le minimum ;
  - 08 à 10b : pour combien d'années, et ce qui se passe quand on tarde à encaisser ;
  - 10c à 13c : les remboursements en plusieurs fois ;
  - 14 à 14c : remboursements mêlés à de l'argent nouveau.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 21 | Écarts |
|---|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 20 | 10b (n° 1638) |
| ʿUlaysh (matn seul) | 20 | 13c (n° 1640) |
| Mukhtaṣar seul | 19 | 09 et 14c (n° 1643) |
| al-Mawwāq | 16 | 09, 14b, 14c non cités ; 13, 13b (n° 1639) |
| al-Kharashī (« ص ») | 15 | 02 (« وَإِنْ »), 07 (n° 1637), 14c (« إذَا ») ; 13, 13c, 14b coupés par le commentaire ou la page |
| « ص » de Mawāhib | 12 | 10b, 10c, 13c absents ; 03 et 06, même sens ; 07, 13, 13b, 14b altérés |

Chaque titre est présent en entier dans un texte au moins. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr. Ce contrôle ne porte pas sur les voyelles ; elles ont été comparées à la lecture.

## Anomalies n° 1636 à 1643

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1636 | 04 | Al-Dardīr (21604/466) : « كَمَّلَ ». | **Corrigé** d'après « ص », al-Kharashī, al-Mawwāq et ʿUlaysh : « كَمُلَ ». |
| 1637 | 07 | « ص » (569/863) et al-Kharashī (91/545) : « عَلَى الْمَقُولِ ». | **Précisé** : « عَلَى الْمَنْقُولِ », comme les quatre autres textes. |
| 1638 | 10b | Al-Dardīr (21604/468) : « عَنْ إجَازَةِ », « une permission ». | **Corrigé** d'après les autres textes : « إجَارَةٍ », « une location » ; al-Dardīr le dit lui-même ensuite (« أَوْ عَنْ كِرَاءٍ »). |
| 1639 | 13, 13b | « ص » (569/865) : « فَإِنْ بَاعَهَا أَوْ إحْدَاهُمَا » ; « إحْدَى وَعِشْرِينَ », comme al-Mawwāq. | **Corrigé** d'après al-Dardīr, ʿUlaysh et le Mukhtaṣar : « بَاعَهَا مَعًا » ; « أَحَدًا وَعِشْرِينَ ». |
| 1640 | 13c | ʿUlaysh (21614/579) : « أَحْوَالِهِ لِأَوَّلٍ », un mot en moins ; al-Mawwāq (21611/897) : « آخَرُ ». | **Corrigé** d'après al-Dardīr, al-Kharashī et le Mukhtaṣar : « آخِرٌ لِأَوَّلٍ ». |
| 1641 | 14b | « ص » (569/867) : « فَأَنْفَقَهَا فَعَلَى حَوْلِهَا » ; « الْعِشْرِينَ ». | **Corrigé** d'après al-Dardīr, ʿUlaysh et al-Kharashī : « وَأَنْفَقَهَا بَعْدَ حَوْلِهَا » ; « الْعَشَرَتَيْنِ ». |
| 1642 | 14c | « ص » et ʿUlaysh (21614/580) : « وَالْأَوْلَى », « il vaut mieux ». | **Corrigé** d'après al-Dardīr et al-Kharashī : « وَالْأُولَى », « la première » ; le sens était changé. |
| 1643 | 09, 14c | Mukhtaṣar (11355/81–82) : « ولو قر » ; « والأولى ابن اقتضى ». | **Corrigé** d'après les autres textes : « وَلَوْ فَرَّ » ; « إنْ اقْتَضَى ». |

Total : 1 643 ; prochain n° = 1644. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** la règle vise le prêt fait avec son propre argent, et le prix des marchandises vendues à crédit par celui qui attend un bon prix. Le commerçant qui vend au fil des jours suit une autre règle (faṣl 05).
- **08 :** al-Dardīr ajoute une condition : si l'on a tardé exprès à se faire rembourser, on paie pour chaque année (Ibn al-Qāsim).
- **09, 10, 10b :** al-Dardīr trouve la phrase de Khalīl confuse et préférerait la supprimer. Le muʿtamad est une année entière après la réception, dans les trois cas : à mettre dans la règle pratique.
- **13 :** le muʿtamad ne retient que trois cas sur neuf : les deux marchandises achetées ensemble.
- **13 à 14c :** cas chiffrés, à recalculer ; exemples simples indispensables.
- Les textes ne parlent pas des comptes bancaires ni des prêts d'aujourd'hui : le dire en alerte si besoin.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 21 identifiants, tous distincts, en ordre, numéros 01 à 14 sans trou.
- Contrôle du site : 1 854 fiches, erreurs 0, anomalies 0 ; 163 pages de la zakât rendues, erreurs JS 0.
- Quiz inchangés : A 1 914 | B 1 914 | C 1 914 | D 1 914.

## Verdict
Faṣl zak-01-04 détaillé : 21 segments.

## Suite
Prochaine unité : 280 = fiches zak-01-04-01, -01b, -02, -03, -04, -05, -06, -07 (8 fiches). Sources : Mawāhib t. 2, p. 310–313 (Shamela 569/860–863) ; al-Dardīr / al-Dasūqī t. 1, p. 466–468 (21604/465–467) ; al-Kharashī à partir de 91/543 ; al-Mawwāq à partir de 21611/886 ; ʿUlaysh à partir de 21614/575. Nouvelle partie : `zak-01-p6.js`. Le faṣl demande environ 3 unités.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 279)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 ✓ | zak-01-04 : plan ✓ (0 fiche sur 21)
Données : plan-p3.js v1.13 | manifeste.js v1.94 | glossaire-p3.js v2.74 | zak-01-p1 à -p4 figés | zak-01-p5.js v1.4
Quiz : A 1 914 | B 1 914 | C 1 914 | D 1 914 ; dernière réponse : A
Anomalies : 1 643 ; prochain n° = 1644 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 280 = zak-01-04-01 à -07 (8 fiches), Mawāhib t. 2, p. 310–313
Textes attendus : aucun (lecture sur Shamela)
```
