# Rapport de vérification — unité 299 (2026-12-26) : le pauvre et le démuni, leurs conditions

**Unité :** fiches zak-01-07-01, -02, -02b, -03, -04, -05, -06 (7 fiches), à la suite dans `zak-01-p9.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 342–346 (Shamela 569, pages 892–896). Le segment 02b est sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 492–494 (Shamela 21604, pages 491–493).
**Témoins :** al-Kharashī et al-ʿAdawī (91/566–569) ; al-Mawwāq (21611/929–933) ; ʿUlaysh (21614/605–607).

**Fichiers :**
- `data/lecons/zak/zak-01-p9.js` v1.3 (≈ 132 Ko) ;
- `data/glossaire-p3.js` v2.88 (6 termes : مَصْرِف، مِسْكِين، رِيبَة، مَلِيء، عَدِيم، مَوْلَى) ;
- `docs/verifications/zak-01-unite298.md` : un point corrigé (voir plus bas) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite299\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Correction du rapport 298
Le rapport 298 disait qu'al-Ḥaṭṭāb excluait de la zakât les descendants d'al-Muṭṭalib. C'est inexact : il explique ainsi le texte de Khalīl qu'il a sous les yeux, puis ajoute « وَلَكِنَّ الَّذِي عَلَيْهِ مَالِكٌ وَأَكْثَرُ أَصْحَابِهِ أَنَّهُمْ بَنُو هَاشِمٍ فَقَطْ ». Sur le fond, il rejoint al-Dardīr. Le n° 1759 est résolu.

## Contrôles
1. **Traçabilité** : 55 fragments arabes cherchés par empreintes dans les pages lues : 54 trouvés ; 1 est une lecture proposée (« الْمَلَاءِ », n° 1774). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 04 : al-Dasūqī et ʿUlaysh « disent de même » qu'Ibn Marzūq ; ils ne le citent pas.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches.
   - **Mashhūr** : 01 (différence entre pauvre et démuni, al-Kharashī), 04 (Hāshim seul, al-Dardīr), 05 (al-Dardīr), 06 (at-Tawḍīḥ, par al-Ḥaṭṭāb).
   - **Rājiḥ** : 04 (Ibn Marzūq, « وَالرَّاجِحُ عِنْدِي »).
   - **Shādhdh** : 06 (Muṭarrif et autres, at-Tawḍīḥ).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 03, 05.
   - **Hukm** : `wajib` 5, `mubah` 2 (02, 06).
4. **Divergences notables** :
   - 03 : celui qu'un autre entretient par bonté (quatre avis) ;
   - 04 : les deux copies de Khalīl ; le besoin suffit-il ? ;
   - 05 : la dette de celui qui peut payer : deux avis, chacun préféré par des savants.
5. **Calcul** relu : 1 200 − 900 = 300 ; 300 × 12 = 3 600.
6. **Glossaire** : « فَقِير » y est déjà défini, à propos des chaussures ; la fiche 01 le définit dans son texte, sans l'ajouter à ses termes.

## Anomalies n° 1773 à 1779

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1773 | 01 | Al-Kharashī (91/566) : « أَبُو عِمْرَانَ » ; al-Mawwāq (21611/929) : « أَبُو عُمَرَ », pour le même avis. | **Précisé** : sans doute Abū ʿUmar (Ibn ʿAbd al-Barr), qu'al-Mawwāq cite deux fois. |
| 1774 | 02 | Al-Mawwāq (21611/930) : « مَعْرُوفَ الْمَلَأِ ». | **Corrigé** par le sens et d'après al-Kharashī : « الْمَلَاءِ », l'aisance. |
| 1775 | 03 | Al-Dardīr (21604/491) : « قَلِيلٌ لَا يَكْفِيهِ عَامَهُ فَلَا يُعْطَى ». | **Corrigé** d'après ʿUlaysh : sans « لَا ». |
| 1776 | 04 | Al-Dasūqī (21604/492) : « أَوْلَادُ عَبْدِ نَوْفَلٍ ». | **Corrigé** d'après la suite : « عَبْدِ مَنَافٍ ». |
| 1777 | 04 | Mawāhib (569/895) : « الثَّلَاثَةُ أَشِقَّاءُ » après deux noms. | **Précisé** d'après al-Dasūqī : il manque ʿAbd Shams. |
| 1778 | 05 | Al-Dasūqī : « ثَاوِيًا » ; al-ʿAdawī : « تَأَوُّلًا قِيمَةٌ لَهُ ». | **Corrigé** d'après Mawāhib : « تَاوِيًا », « تَاوٍ لَا قِيمَةَ لَهُ ». |
| 1779 | 05 | Al-Dardīr : « حَبْسُهُ عَلَيْهِ » ; al-Mawwāq : « بِعَدَمِ إجْرَائِهِ ». | **Corrigé** : « حَسْبُهُ » (al-Dasūqī) ; « إجْزَائِهِ » (par le sens). |

Total : dernier n° 1779 (n° 1717 annulé), soit 1 778 anomalies ; prochain n° = 1780. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p9.js, glossaire-p3.js : OK. `verif.js` : 2 077 termes, erreurs 0, doublons 0.
- Titres, titres arabes et matn repris du plan par script ; termes identiques au glossaire (0 écart). Trois renvois visent des fiches à venir : 10, 12c, 17b.
- `quizstat.js` (tout le cours) : A 2 028 | B 2 028 | C 2 028 | D 2 028. Unité 299 : 28 questions, 7 par position ; première réponse : A (la dernière de l'unité 297 était B) ; dernière : C ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 1 962 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 fiches : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 04 relue à l'écran. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 300 = zak-01-07-07, -08, -09, -10, -11, -11b, -11c, -12 (8 fiches). Sources : Mawāhib t. 2, p. 346–350 (Shamela 569/896–900) ; al-Dardīr / al-Dasūqī t. 1, p. 494–495 (21604/493–494) ; al-Kharashī à partir de 91/569 ; al-Mawwāq à partir de 21611/933 ; ʿUlaysh à partir de 21614/607. À la suite dans `zak-01-p9.js`.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 299)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 06 ✓ (7 fiches sur 70)
Données : plan-p3.js v1.18 | manifeste.js v1.98 | glossaire-p3.js v2.88 | zak-01-p1 à -p8 figés | zak-01-p9.js v1.3
Quiz : A 2 028 | B 2 028 | C 2 028 | D 2 028 ; dernière réponse : C
Anomalies : dernier n° 1779 (n° 1717 annulé) ; prochain n° = 1780 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 300 = zak-01-07-07 à -12 (8 fiches), Mawāhib t. 2, p. 346–350
Textes attendus : aucun (lecture sur Shamela)
```
