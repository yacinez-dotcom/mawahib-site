# Rapport de vérification — unité 255 (2026-12-24) : plan du Kitāb al-Zakāt, et détail du faṣl zak-01-01 (le bétail)

**Unité :** squelette du Kitāb al-Zakāt (préfixe `zak`) : un bāb, huit fuṣūl ; masāʾil relevées pour le premier, zak-01-01 : 69 segments. Aucune fiche.
**Source :** Mawāhib al-Jalīl, t. 2, p. 255–377 (Shamela 569, pages 805–927) ; pour zak-01-01, p. 255–277 (805–827).
**Croisement (zak-01-01) :** al-Sharḥ al-kabīr, t. 1, p. 430–447 (Shamela 21604, pages 429–446).
**Témoins (zak-01-01) :** al-Kharashī (91/501–521) ; al-Mawwāq (21611/808–843) ; ʿUlaysh (21614/525–549) ; Mukhtaṣar seul (11355/75–76).

**Fichiers :**
- `data/plan-p3.js` v1.7 (≈ 106 Ko) ;
- inchangés : les fiches, le glossaire, le manifeste, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite255\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Structure du kitāb
Le « ص » compte 248 lemmes. Khalīl n'ouvre que deux fuṣūl : les bénéficiaires et la zakât al-fitr. Tout ce qui précède est d'un seul tenant : 188 lemmes, alors que le socle n'accepte que deux chiffres (99 numéros par faṣl). Cette partie est donc répartie en six fuṣūl, d'après les titres que porte l'édition d'al-Dardīr. **Ces six divisions ne sont pas de Khalīl** ; le plan le dit en commentaire.

| Faṣl | Sujet | Mawāhib, t. 2 | Lemmes |
|---|---|---|---|
| 01 | Le bétail | p. 255–277 | 53 |
| 02 | Les récoltes | p. 278–290 | 30 |
| 03 | L'or, l'argent et ce qu'ils rapportent | p. 290–310 | 37 |
| 04 | L'argent prêté | p. 310–318 | 16 |
| 05 | Les marchandises, l'argent confié, les biens légués, l'effet des dettes | p. 318–334 | 33 |
| 06 | Les mines et les trésors enfouis | p. 334–342 | 19 |
| 07 | À qui et comment donner (« فَصْلٌ وَمَصْرِفُهَا ») | p. 342–364 | 41 |
| 08 | La zakât al-fitr (« فَصْلٌ يَجِبُ بِالسُّنَّةِ ») | p. 364–377 | 19 |

## Squelette de zak-01-01
- **Composition :** 53 lemmes du « ص » (01 à 53) ; 1 découpé en deux (50, 50b) ; 15 segments absents du « ص », pris dans le matn d'al-Dardīr.
- **Contenu :**
  - 01 à 04 : les conditions ;
  - 05 à 12b : les chameaux ; 13 à 15 : les bovins ; 16 à 18c : les moutons et les chèvres ;
  - 19 à 23 : les espèces mêlées ; 24 à 29b : échanger ou vendre son troupeau ;
  - 30 à 41 : les troupeaux mis en commun ;
  - 42 à 53b : le collecteur, ses retards, les fraudeurs.

## Contrôle des titres arabes
Chaque `titre_ar` a été cherché, sans voyelles ni espaces, dans les textes :

| Texte | Trouvés sur 69 | Écarts |
|---|---|---|
| Matn d'al-Dardīr (mots entre parenthèses) | 68 | 08 : un mot du matn mêlé au commentaire |
| ʿUlaysh (matn seul) | 67 | 42, 44 (n° 1509, 1510) |
| Mukhtaṣar seul | 65 | 20c, 21 (n° 1512), 29b et 45 (graphies) |
| al-Kharashī (« ص ») | 51 | titres cités en morceaux ou coupés par le commentaire |
| al-Mawwāq | 43 | titres cités en morceaux, coupés ou non cités |
| « ص » de Mawāhib | 28 | segments absents, ou complétés |

Les écarts avec le « ص » sont notés en commentaire du plan. Chaque titre français a été rédigé d'après le commentaire d'al-Dardīr.

## Anomalies n° 1504 à 1512

| N° | Segment | Constat | Résultat |
|---|---|---|---|
| 1504 | 16 | ʿUlaysh et le Mukhtaṣar seul : « فِي أَرْبَعِينَ شَاةً ». | **Précisé** : « شَاةٌ » chez al-Dardīr et dans le « ص » : c'est la bête due. |
| 1505 | 30 | « ص » (569/816) : « وَخَلْطُ الْمَاشِيَةِ ». | **Corrigé** d'après les autres textes : « وَخُلَطَاءُ ». |
| 1506 | 31 | « ص » (569/816) : « إنَّ نُوِيَتْ ». | **Corrigé** : « إنْ نُوِيَتْ ». |
| 1507 | 32 | « ص » (569/816) : « وَكُلُّ حُرٍّ ». | **Corrigé** d'après le sens donné par al-Kharashī : « وَكُلٌّ حُرٌّ مُسْلِمٌ », chacun est libre et musulman. |
| 1508 | 36 | « ص » et matn de ʿUlaysh : « وَمُرَاحٍ ». | **Corrigé** : « وَمَرَاحٍ » ; al-Dardīr et ʿUlaysh disent « avec fatḥa ». |
| 1509 | 42 | ʿUlaysh (21614/542) : « بِجَذْبِ ». | **Corrigé** : « بِجَدْبٍ » ; al-Dardīr dit « avec un dâl sans point ». |
| 1510 | 44 | ʿUlaysh (21614/544) : « أَوْصَى بِهِمَا ». | **Corrigé** d'après les autres textes : « بِهَا ». |
| 1511 | 50b | « ص » (569/825) : « فَلِكُلِّ مَا فِيهِ ». | **Corrigé** d'après l'analyse d'al-Dardīr : « فَلِكُلٍّ مَا فِيهِ ». |
| 1512 | 20c, 21 | Mukhtaṣar seul : « فَالْأَكْثَرُ » et « فَمِنْ الْأَكْثَرِ » inversés. | **Précisé** : même sens. |

Total : 1 512 ; prochain n° = 1513. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Points à retenir pour les fiches
- **12b :** une note du Mukhtaṣar seul (11355/75) donne quatre ans à la ḥiqqa et cinq à la jadhaʿa ; al-Dardīr : trois et quatre ans **révolus**. Suivre al-Dardīr.
- **18c :** al-Dardīr (21604/434) écrit « الَّتِي تَبْلُغُ سِنَّ الْإِجْزَاءِ » pour la petite bête que l'on refuse ; une négation semble manquer. À vérifier dans les témoins.
- **32, 53b :** esclaves, révoltés : droit classique, à traiter au passé. Le collecteur (42 à 53) aussi, pour une bonne part ; dire ce que fait un éleveur sans collecteur (42b).
- **40 :** « le partenaire de mon partenaire est mon partenaire » : avis répandu (al-Dardīr).
- **51, 53 :** Khalīl laisse la question ouverte ; al-Dardīr tranche. Donner les deux.
- **Calculs :** beaucoup de seuils ; prévoir des exemples chiffrés, recalculés par script.

## Contrôles techniques
- `node --check` : plan-p3.js : OK.
- 69 identifiants, tous distincts, en ordre, numéros 01 à 53 sans trou ; le plan s'affiche sur le site (relu à l'écran) : 4 kutub, erreurs du socle 0, anomalies 0, erreurs JS 0.
- Quiz inchangés : A 1 748 | B 1 748 | C 1 748 | D 1 748.

## Verdict
Plan du Kitāb al-Zakāt en place ; premier faṣl détaillé (69 segments).

## Suite
Prochaine unité : 256 = fiches zak-01-01-01, -02, -02b, -03, -04, -05, -06, -07 (8 fiches : les conditions, le début des chameaux). Sources : Mawāhib t. 2, p. 255–258 (Shamela 569/805–808) ; al-Dardīr / al-Dasūqī t. 1, p. 430–433 (Shamela 21604/429–432) ; al-Kharashī à partir de 91/501 ; al-Mawwāq à partir de 21611/808 ; ʿUlaysh à partir de 21614/525 ; at-Tawḍīḥ à partir de 14442/670. Dans un nouveau fichier `data/lecons/zak/zak-01-p1.js`, à ajouter au manifeste. À 8 fiches par unité, le faṣl demande environ 9 unités.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), avec un index de recherche par livre ; rappelée le 2026-12-24 (unités 252 et 254), sans réponse.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 255)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01 : plan des 8 fuṣūl ✓, zak-01-01 détaillé (0 fiche sur 69)
Données : plan-p3.js v1.7 | manifeste.js v1.89 | glossaire-p3.js v2.53 | sal-01-p52.js v52.1
Quiz : A 1 748 | B 1 748 | C 1 748 | D 1 748 ; dernière réponse : C
Anomalies : 1 512 ; prochain n° = 1513 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 256 = zak-01-01-01 à -07 (8 fiches), Mawāhib t. 2, p. 255–258 ; nouveau fichier data/lecons/zak/zak-01-p1.js
Textes attendus : aucun (lecture sur Shamela)
```
