# Rapport de vérification — unité 224 (2026-12-24) : squelette du faṣl sal-01-19 (la prière de l'éclipse)

**Unité :** squelette du faṣl sal-01-19 (« فَصْلٌ سُنَّ وَإِنْ لِعَمُودِيٍّ … ») : 17 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 199–204 (Shamela 569, pages 749–754).
**Croisement :** al-Sharḥ al-kabīr (matn), t. 1, p. 401–405 (Shamela 21604, pages 400–404).
**Témoins :** al-Kharashī (91/460–463) ; al-Mawwāq (21611/731–739) ; ʿUlaysh (21614/457–462) ; Mukhtaṣar seul (11355/69).

**Fichiers :**
- `data/plan-p3.js` v1.2 (faṣl sal-01-19, ≈ 27 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite224\` sur le PC. Rapports des unités 221 à 224 non enregistrés dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les deux anomalies nouvelles sont précisées et ne s'y ajoutent pas.

## Squelette
- **Composition :**
  - 15 lemmes du « ص » de Mawāhib, le nombre que donnait déjà `data/plan.js` ;
  - 2 segments absents du « ص », pris dans le matn d'al-Dardīr : 03b et 04b.
- **Début et fin :** de Mawāhib 569/749 et al-Dardīr 21604/400 jusqu'à « فَصْلٌ سُنَّ الِاسْتِسْقَاءُ » (sal-01-20, la demande de pluie ; Mawāhib 569/755, al-Dardīr 21604/404), exclu.
- **Contenu :**
  - 01 à 03b : statut, éclipse du soleil, forme de la prière ;
  - 04 à 05 : éclipse de lune ;
  - 06 à 10 : ce qui est recommandé ;
  - 11 à 14 : temps, retardataire, répétition, éclipse qui finit pendant la prière ;
  - 15 : ordre entre plusieurs prières.
- **Lemme complété (1) :** 07. Le « ص » s'arrête avant « فِي الْقِيَامَاتِ » ; le commentaire du plan l'indique.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles, dans les textes :

| Texte | Trouvés | Écarts |
|---|---|---|
| « ص » de Mawāhib | 12 des 15 | 04 et 06 : variantes ; 07 : complété |
| Matn d'al-Dardīr | 6 sur 17 | les 11 autres : le commentaire est mêlé au matn ; relus un à un |
| al-Kharashī | 17 sur 17 | aucun |
| al-Mawwāq | 14 sur 17 | 03 et 04 : autre découpage ou variante ; 15 : cité en deux morceaux |
| ʿUlaysh | 16 sur 17 | 15 : mots collés en fin de ligne ; relu |
| Mukhtaṣar seul | 17 sur 17 | aucun |

La recherche ignore les voyelles ; les écarts de voyelles ont été relevés à la lecture (tableau suivant).

## Anomalies n° 1331 et 1332

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1331 | 01, 04, 06 | Le « ص » de Mawāhib diffère d'al-Dardīr : « لَمْ يُجِدَّ سَيْرَهُ », « الْقَمَرِ », « فِي الْمَسْجِدِ ». | **Précisé** : chaque choix est noté en commentaire du plan. |
| 1332 | 01, 07 | Voyelles différentes selon les témoins (« سَيْرَهُ », « مُوَالَيَاتِهَا »). | **Précisé** : notées en commentaire du plan. |

Total : 1 332 ; prochain n° = 1333. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **01 :** Khalīl écrit « وَإِنْ » et non « وَلَوْ » : al-Ḥaṭṭāb y voit le refus de l'avis qu'al-Lakhmī attribue à Mālik (seulement ceux qui sont tenus au vendredi). Al-Dardīr excepte le voyageur pressé pour une raison importante ; al-Dasūqī retient que tout voyageur pressé est excepté.
- **02 :** al-Ḥaṭṭāb : on prie dès que l'éclipse est visible pour les gens, même partielle ; non si seuls les astronomes la perçoivent.
- **04 :** éclipse de lune : al-Ḥaṭṭāb comprend que Khalīl la dit sunna ; al-Dardīr : recommandée. Statut à établir avec al-Dasūqī.
- **05 :** al-Lakhmī et Ashhab admettent le groupe pour l'éclipse de lune.
- **06 :** Mawāhib (569/751) attribue à Ibn Ḥabīb l'avis sur le lieu de prière en plein air ; at-Tawḍīḥ (14442/588) l'attribue à Ibn Wahb. À traiter dans la fiche.
- **07 :** redire la Fātiḥa à la seconde récitation de chaque rakʿa : avis répandu ; Muḥammad ibn Maslama en dispense.
- **09, 10 :** oublier d'allonger entraîne-t-il une prosternation avant le salut ? Sanad et Zarrūq le disent.
- **12 :** il s'agit de la seconde inclinaison, qui est le pilier ; al-Ḥaṭṭāb répond à al-Mashaddālī.
- **14 :** deux cas à distinguer, avant ou après une rakʿa complète (al-Ḥaṭṭāb, al-Dardīr).
- **15 :** al-Ḥaṭṭāb juge impossible, dans l'usage de la nature, qu'une éclipse du soleil tombe un jour de fête.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 17 identifiants, tous distincts ; les 17 s'affichent dans le plan du site.
- Données de tout le site : 1 494 fiches de règles, 1 840 termes, erreurs 0, erreurs JS 0, aucune anomalie sur sal-01-19.
- Quiz inchangés.

## Verdict
Squelette du faṣl sal-01-19 en place (17 segments).

## Suite
Prochaine unité : 225 = fiches sal-01-19-01, -02, -03, -03b, -04, -04b, -05 et -06 (8 fiches). Sources : Mawāhib t. 2, p. 199–201 (Shamela 569/749–751) ; al-Dardīr / al-Dasūqī t. 1, p. 401–403 (Shamela 21604/400–402) ; al-Kharashī 91/459–460 ; al-Mawwāq 21611/731–734 ; ʿUlaysh 21614/457–459 ; at-Tawḍīḥ à partir de 14442/588. À la suite dans `sal-01-p45.js` (≈ 121 Ko). Puis unité 226 : -07 à -15 (9 fiches, à répartir) et synthèse.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 224)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -18 ✓ | sal-01-19 : squelette (17 segments), fiches à faire
Données : plan-p3.js v1.2 | manifeste.js v1.82 | glossaire-p3.js v2.29 | sal-01-p45.js v45.3 (≈ 121 Ko)
Quiz : A 1 542 | B 1 542 | C 1 542 | D 1 542 ; dernière réponse : A
Anomalies : 1 332 ; prochain n° = 1333 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 225 = sal-01-19-01 à -06 (8 fiches), Mawāhib t. 2, p. 199–201 ; al-Dardīr t. 1, p. 401–403
Textes attendus : aucun (lecture sur Shamela)
```
