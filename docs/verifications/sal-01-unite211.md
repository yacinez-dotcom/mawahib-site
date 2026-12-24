# Rapport de vérification — unité 211 (2026-12-24) : squelette du faṣl sal-01-17 (la prière de la peur)

**Unité :** squelette du faṣl sal-01-17 (« فَصْلٌ رُخِّصَ لِقِتَالٍ جَائِزٍ … ») : 27 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 185–189 (Shamela 569, pages 735–739).
**Croisement :** al-Sharḥ al-kabīr (matn) et Ḥāshiyat al-Dasūqī, t. 1, p. 391–396 (Shamela 21604, pages 390–395).
**Témoins :** al-Kharashī (91/447–451) ; al-Mawwāq (21611/709–715) ; Mukhtaṣar seul (11355/65–66).

**Fichiers :**
- `data/plan-p3.js` v1.0 (nouveau) : suite du plan, `plan-p2.js` étant figé à ≈ 180 Ko ;
- `data/manifeste.js` v1.80 : charge `plan-p3.js` juste après `plan-p2.js` ;
- inchangés : les fiches, le glossaire, le code, le contrat (il prévoit déjà `plan-p3.js`).

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite211\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont précisées et ne s'y ajoutent pas.

## Squelette
- **Composition :**
  - 13 lemmes du « ص » de Mawāhib, le nombre que donnait déjà `data/plan.js` ;
  - 14 segments absents du « ص », pris dans le matn d'al-Dardīr (suffixes b, c… du lemme qui les précède).
- **Début et fin :** de Mawāhib 569/735 et al-Dardīr 21604/390 jusqu'à « فَصْلٌ سُنَّ لِعِيدٍ » (sal-01-18, les deux fêtes ; Mawāhib 569/739, al-Dardīr 21604/395), exclu.
- **Contenu :**
  - 01 à 03 : quand on peut répartir les hommes en deux groupes ;
  - 04 à 07c : déroulement de la prière avec les deux groupes ;
  - 08 : prier autrement (deux imams, ou seul) ;
  - 08b à 11 : au plus fort du combat ;
  - 12 à 12c : la fin du danger, la fausse alerte ;
  - 12d et 12e : l'oubli de l'imam ;
  - 13 : une rakʿa par groupe.
- **Lemmes complétés (2) :** 05 (le « ص » n'en cite que « فِي الثُّنَائِيَّةِ ») et 13 (il s'arrête à « الْأَرْجَحِ »).

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles, dans les textes :

| Texte | Trouvés | Écarts |
|---|---|---|
| « ص » de Mawāhib | 11 des 13 | les 2 lemmes complétés (05, 13) |
| al-Mawwāq | 27 sur 27 | — |
| Matn d'al-Dardīr | 22 sur 27 | 05 : « فَ » hors du matn ; 08c, 12b, 12e et 13 : « و » séparé du mot par les parenthèses |
| al-Kharashī | 25 sur 27 | 08b : variante ; 13 : lemme arrêté à « الرُّبَاعِيَّةِ » |
| Mukhtaṣar seul | 24 sur 27 | 05 et 08b : variantes ; 13 : « أرباعية », faute |

La recherche ignore les voyelles ; les écarts de voyelles ont été relevés à la lecture (tableau suivant).

## Anomalies n° 1296 et 1297

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1296 | 04 | « ص » de Mawāhib : « وَعِلْمُهُمْ » (leur savoir) ; al-Dardīr et al-Mawwāq : « وَعَلَّمَهُمْ » (il leur apprend). | **Précisé** : leçon d'al-Dardīr, qui explique « الْإِمَامُ كَيْفِيَّتَهَا ». |
| 1297 | 02, 05, 08b, 08c, 09, 12, 13 | Variantes ou fautes des témoins. | **Précisé** : notées en commentaire du plan. |

Total : 1 297 ; prochain n° = 1298. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** al-Ḥaṭṭāb cite Sanad, d'après Ibn al-Mawwāz : une facilité, ni sunna ni obligation. Al-Dardīr : « اسْتِنَانًا عَلَى الرَّاجِحِ » (sunna). Divergence à exposer.
- **07 :** al-Dardīr retient l'attente debout (« وَهُوَ الْمُعْتَمَدُ ») ; al-Ḥaṭṭāb juge aussi plus juste la transmission qui la donne pour répandue.
- **08 :** al-Ḥaṭṭāb trouve « بِإِمَامَيْنِ » mal fondé (« مُشْكِلٌ ») ; pour al-Dasūqī, « جَازَ » veut dire valable après coup, mais réprouvé au départ.
- **08b :** la fin du temps de choix est un ajout de Khalīl ; Ibn Hārūn penchait pour le temps de nécessité. Al-Dasūqī limite ce retard à ceux qui espèrent voir l'ennemi partir.
- **09 :** al-Ḥaṭṭāb et al-Dasūqī : seulement si l'on ne peut pas former deux groupes.
- **11 :** al-Dasūqī, d'après al-ʿAdawī : le muʿtamad ne permet de garder l'objet souillé que si l'on en a besoin.
- **12e :** al-Dardīr critique le « وَإِلَّا » de Khalīl : le second groupe se prosterne aussi pour un oubli commis avec le premier.
- **13 :** Khalīl cite deux avis ; al-Dardīr préfère le premier (seules sont nulles les prières de la première et, sur quatre rakʿa, de la troisième).

## Contrôles techniques
- `node --check` : plan-p3.js, manifeste.js : OK.
- 27 identifiants, tous distincts ; les 27 s'affichent dans le plan du site.
- Données de tout le site : 1 421 fiches de règles, 1 816 termes, erreurs 0, erreurs JS 0, aucune anomalie sur sal-01-17.
- Quiz inchangés.

## Verdict
Squelette du faṣl sal-01-17 en place (27 segments).

## Suite
Prochaine unité : 212 = fiches sal-01-17-01, -01b, -02, -02b, -02c, -03, -04 et -04b (8 fiches). Sources : Mawāhib t. 2, p. 185–186 (Shamela 569/735–736) ; al-Dardīr / al-Dasūqī t. 1, p. 391–392 (Shamela 21604/390–391) ; al-Kharashī 91/447–448 ; al-Mawwāq 21611/709–710 ; ʿUlaysh 21614/442 et suivantes. À la suite dans `sal-01-p43.js` (≈ 69 Ko).

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 211)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -16 ✓ | sal-01-17 : squelette (27 segments), fiches à faire
Données : plan-p3.js v1.0 | plan-p2.js v1.19 (figé) | manifeste.js v1.80 | glossaire-p3.js v2.20 | sal-01-p43.js v43.1 (≈ 69 Ko)
Quiz : A 1 465 | B 1 465 | C 1 465 | D 1 465 ; dernière réponse : B
Anomalies : 1 297 ; prochain n° = 1298 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 212 = sal-01-17-01 à -04b (8 fiches), Mawāhib t. 2, p. 185–186 ; al-Dardīr t. 1, p. 391–392
Textes attendus : aucun (lecture sur Shamela)
```
