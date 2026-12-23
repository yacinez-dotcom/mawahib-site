# Rapport de vérification — unité 197 (2026-12-23) : squelette du faṣl sal-01-16 (la prière du vendredi)

**Unité :** squelette du faṣl sal-01-16 (« فَصْلٌ شَرْطُ الْجُمُعَةِ وُقُوعُ كُلِّهَا بِالْخُطْبَةِ … », la prière du vendredi) : 96 segments.
**Source :** Mawāhib al-Jalīl, t. 2, p. 158–185 (Shamela 569, pages 708–735).
**Croisement :** al-Sharḥ al-kabīr (matn), t. 1, p. 372–391 (Shamela 21604, pages 371–390).
**Témoins :**
- al-Kharashī (91/426–447, lemmes) ;
- Mukhtaṣar seul (11355/58–64).

**Fichiers :**
- `data/plan-p2.js` v1.19 (faṣl sal-01-16, ≈ 180 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite197\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 5 alertes en attente (seuil : plus de 8). Deux anomalies nouvelles (n° 1248 et 1249), précisées.

## Squelette sal-01-16
- **Composition :** 96 segments :
  - 54 lemmes du « ص » de Mawāhib, le nombre que donnait déjà `data/plan.js`. Deux sont découpés, car ils portent deux règles : 08 (le groupe requis la première fois ; ensuite, douze hommes) et 16 (qui est tenu ; l'habitant à demeure). Cela fait 56 segments.
  - 40 segments absents du « ص », pris dans le matn d'al-Dardīr. Ils portent les suffixes b, c… du lemme qui les précède.
- **Début et fin :**
  - Le faṣl commence à Mawāhib 569/708 (t. 2, p. 158) et à al-Dardīr 21604/371.
  - Il s'arrête avant « فَصْلٌ رُخِّصَ لِقِتَالٍ جَائِزٍ » (sal-01-17, la prière de la peur ; Mawāhib 569/735, al-Dardīr 21604/390).
- **Contenu :**
  - 01 à 15 : conditions de validité (temps, lieu, mosquée, groupe, imam, sermons) ;
  - 16 à 19 : qui est tenu d'y aller ;
  - 20 à 28c : actes recommandés ;
  - 29 à 31 : prier le ẓuhr ce jour-là, l'autorisation du gouvernant ;
  - 32 et 32b : le lavage ;
  - 33 à 36 : ce qui est permis ;
  - 36b à 39 : ce qui est déconseillé ;
  - 40 à 45 : ce qui est interdit pendant le sermon ;
  - 46 à 49 : les ventes à l'heure de l'appel ;
  - 49b à 54b : les excuses.
- **Lemmes complétés (6) :** 02, 10, 29, 32, 41 et 46. Le « ص » n'en cite que le début ; la suite vient d'al-Dardīr, et le commentaire du segment l'indique.
- **Contrôle :** chaque `titre_ar` a été cherché sans voyelles dans les textes :
  - Mawāhib : 47 des 56 segments du « ص » mot pour mot ; les 9 autres sont les lemmes complétés ou corrigés (02, 08, 09, 10, 29, 32, 40, 41, 46) ;
  - matn d'al-Dardīr : 89 des 96 ; les 7 autres s'expliquent : variantes ou fautes (04b, 30, 35, 36, 51b), citation du Coran entre accolades (28b), coupure du matn par le commentaire (34b) ;
  - Mukhtaṣar seul : 83 des 96 ; les 13 autres : mots collés, appels de note ou coupures de page (02, 04b, 23, 28c, 29b), fautes (17, 27, 47b, 49c, 50) et variantes (30, 35, 36) ;
  - al-Kharashī : 83 des 96 ; les autres écarts sont des variantes ou des lemmes coupés autrement.
- **Lecture :** les titres français suivent le sens donné par al-Dardīr pour les segments difficiles. L'explication complète sera lue fiche par fiche ; un titre pourra alors être précisé.

## Anomalies n° 1248 et 1249

| N° | Segments | Constat | Résultat |
|---|---|---|---|
| 1248 | 08, 09, 10, 15, 18, 24, 30, 35, 36, 37, 40, 43, 46, 49 | Le « ص » de Mawāhib diffère d'al-Dardīr (voyelles, mots ou ordre). | **Précisé** : chaque choix est noté en commentaire du plan. |
| 1249 | 02, 04b, 06b, 16b, 18, 22b, 27, 28b, 29b, 39, 42c, 42d, 43, 44, 46, 47b, 49b, 50, 51b, 52 | Variantes ou fautes des témoins (al-Dardīr, al-Kharashī, Mukhtaṣar seul). | **Précisé** : notées en commentaire du plan. |

Points à retenir pour les fiches :
- **04b :** al-Dardīr imprime « لِأَذَى بِنَاءٍ خَفَّ » ; la bonne leçon est « لَا ذِي بِنَاءٍ خَفَّ » (al-Kharashī).
- **08 :** « أَوَّلًا » (la première fois), selon al-Dardīr, et non « أَوْ لَا » (ou non) : l'explication d'al-Dardīr repose sur ce mot.
- **15 :** le « ص » a mêlé deux passages de Khalīl.
- **07 :** al-Dardīr retient un avis plus large que Khalīl (« وَالْمُعْتَمَدُ الصِّحَّةُ مُطْلَقًا ») ; la fiche devra l'exposer.
- **53 :** al-Dardīr limite cette excuse à la prière en groupe, sans la jumuʿa.

Total : 1 249 ; prochain n° = 1250. Non résolus : 47, dont 5 alertes en attente : 1132, 1146, 1182, 1184, 1193.

## Contrôles techniques
- `node --check` : plan-p2.js v1.19 : OK.
- 96 identifiants sal-01-16 dans le plan, tous distincts ; les 96 s'affichent dans le plan du site, sans erreur JS.
- `controle_site.py`, partie « données » (tout le site) : 1 325 fiches de règles, 1 760 termes, erreurs 0, anomalies 0.
- `plan-p2.js` approche de la limite de 200 Ko : le squelette suivant (sal-01-17) ira dans un nouveau fichier `plan-p3.js`, à déclarer dans le manifeste.

## Verdict
Squelette du faṣl sal-01-16 en place (96 segments). Aucune fiche dans cette unité.

## Suite
Prochaine unité : 198 = fiches sal-01-16-01, -02, -02b, -03, -03b, -04 et -04b (7 fiches : le temps, le lieu, la mosquée). Sources : Mawāhib t. 2, p. 158–160 (Shamela 569/708–710) ; al-Dardīr / al-Dasūqī t. 1, p. 372–375 (Shamela 21604/371–374) ; al-Kharashī 91/426–429 ; al-Mawwāq 21611/670 et suivantes. Les fiches iront dans `sal-01-p40.js`.

## ÉTAT DU PROJET — 2026-12-23 (fin de l'unité 197)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : squelette (96 segments), fiches à faire
Données : plan-p2.js v1.19 (≈ 180 Ko) | manifeste.js v1.76 | glossaire-p3.js v2.07 | sal-01-p40.js v40.0 (≈ 20 Ko)
Quiz : A 1 367 | B 1 367 | C 1 367 | D 1 367 ; dernière réponse : A
Anomalies : 1 249 ; prochain n° = 1250 ; alertes en attente : 5 (1132, 1146, 1182, 1184, 1193)
Prochaine unité : 198 = sal-01-16-01 à -04b (7 fiches), Mawāhib t. 2, p. 158–160 ; al-Dardīr t. 1, p. 372–375
Textes attendus : aucun (lecture sur Shamela)
```
