# Rapport de vérification — unité 253 (2026-12-24) : le respect de la tombe, l'ouvrir, sa profondeur, les cas d'extrême nécessité

**Unité :** fiches sal-01-21-97, -98, -98b, -98c, -98d, -98e, -98f, -98g (8 fiches), dans une nouvelle partie, `sal-01-p52.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 252–254 (Shamela 569, pages 802–804), pour les fiches 97 et 98. Les six autres segments (98b à 98g) sont absents du « ص » : ils reposent sur al-Dardīr et les témoins.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 428–429 (Shamela 21604, pages 427–428).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/498–500) ;
- al-Mawwāq (21611/802–805) ;
- ʿUlaysh (21614/517–522) ;
- at-Tawḍīḥ (14442/653, 664–668).

**Fichiers :**
- `data/lecons/sal/sal-01-p52.js` v52.0 (nouveau, ≈ 55 Ko) : à la suite de la partie 51, le fichier aurait dépassé 200 Ko ;
- `data/manifeste.js` v1.89 (ajout de `sal-01-p52.js`) ;
- `data/glossaire-p3.js` v2.52 (7 termes : « حَبْس », « نَبْش », « عَجْبُ الذَّنَبِ », « بَيِّنَة », « بَقْر », « نِصَاب », « وَطْءُ شُبْهَةٍ ») ;
- inchangés : plan-p3.js v1.6, sal-01-p51.js v51.2 (figé), le code.

**Livraison :** deux commits sur `main` (GitHub ; le second déplace l'unité dans la partie 52) et copie dans `livrables\unite253\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les onze anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 61 fragments arabes cherchés, sans voyelles ni espaces, dans les pages des six ouvrages. 59 trouvés par l'outil, dans le livre annoncé. Les deux autres ont été vérifiés à la lecture : « يحرم أن يمشي عليه » (at-Tawḍīḥ, 14442/667, page non rechargée par l'outil) et « إذَا اُحْتِيجَ إلَى الْمَقْبَرَةِ لِمَصَالِحِ الْمُسْلِمِينَ » (à cheval sur 569/803 et 804).
2. **Attributions et règles** : corrections à la relecture :
   - 98 : la règle étendait à l'objet oublié la condition « le propriétaire refuse la valeur », que les textes posent pour le linceul (al-Dardīr) et le terrain (ʿUlaysh) ; réécrite ;
   - 97 : les trois conditions sont attribuées à al-Dardīr et al-Dasūqī ;
   - 98d : Ibn Bashīr écarte le désaccord ; il ne parle pas d'hésitation ;
   - 98g : « l'enfant aurait été musulman », absent des textes, retiré.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches. « الْمُعْتَمَد » est écrit par al-Dasūqī en 98b et 98e.
   - **Rājiḥ** : 98b (Ibn al-Labbād) ; 98d (Ibn Yūnus, « الصَّوَابُ عِنْدِي ») ; 98e (Ibn al-Qāsim) ; 98f (Ibn al-Qaṣṣār).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces pages.
   - **Hukm** : `haram` (97, 98e, 98f), `wajib` (98b, 98c), `mubah` (98, 98d, 98g). Quand les textes ne nomment pas la qualification (98c, 98d, 98e, 98g), une alerte le dit.
4. **Divergences notables** :
   - 97 : marcher sur une tombe bombée : déconseillé, ou interdit d'après la phrase citée par at-Tawḍīḥ.
   - 98 : trois avis sur le terrain privé ; al-Dasūqī ne tranche pas.
   - 98b : quatre avis sur ce que l'on doit ; al-Kharashī fait payer celui qui a pris la tombe.
   - 98e : ouvrir pour sauver l'enfant : non (Ibn al-Qāsim, retenu), oui (Ashhab, Saḥnūn, Aṣbagh, al-Lakhmī, Ibn Yūnus).
   - 98g : cimetière des siens, bord de celui des musulmans, ou entre les deux.
5. **Langue** : titres et matn repris du plan par script (8 sur 8). Termes identiques au glossaire.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule. La fiche 98e porte une remarque de prudence qui vient de nous : ces textes suivent la médecine de leur temps ; devant une urgence, on appelle les secours.

## Anomalies n° 1484 à 1494

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1484 | 97 | ʿUlaysh (21614/518) : « الْقِيَامُ جَوَازُ الِانْتِفَاعِ ». | **Précisé** : on attend « الْقِيَاسُ » ; lecture proposée, avis non repris. |
| 1485 | 97 | Al-ʿAdawī (91/498) : « يُحْفَرَ عَنْهُ ». | **Corrigé** d'après Mawāhib et ʿUlaysh : « عَلَيْهِ ». |
| 1486 | 98 | ʿUlaysh (21614/519) : « وَلَوْ قَلَّ أَوَّلُهُ ». | **Corrigé** d'après al-Dardīr : « أَوْ لَهُ ». |
| 1487 | 98 | Faire sortir le corps à tout moment : Ibn Rushd (al-Dasūqī) ou Ibn Bashīr (ʿUlaysh, d'après Ibn ʿArafa). | **Précisé** : Ibn Rushd retenu, d'après al-Mawwāq (21611/804). |
| 1488 | 98b | Al-Mawwāq (21611/804) : « فَقِيلَ ثَانٍ ». | **Corrigé** d'après ʿUlaysh : « حَفْرُ قَبْرٍ ثَانٍ ». |
| 1489 | 98b | Al-Dasūqī compare le creusement au prix de la terre ; les autres, à une seconde tombe. | **Précisé** : la fiche suit at-Tawḍīḥ, al-Mawwāq et ʿUlaysh. |
| 1490 | 98c | Al-Dardīr (21604/428) : « وَنُدِبَ عُمْقُهُ ». | **Corrigé** d'après Khalīl (fiche 64b) et at-Tawḍīḥ : « عَدَمُ عُمْقِهِ ». |
| 1491 | 98d | ʿUlaysh (21614/520) : « لِأَنَّ الْمَيِّتَ يُؤْلِمُهُ ». | **Corrigé** d'après la phrase d'Ibn Yūnus chez al-Mawwāq : « لَا يَأْلَمُهُ ». |
| 1492 | 98d | ʿUlaysh (21614/520) : « عَمَّا قَالَ عَبْدُ الْحَقِّ ». | **Corrigé** d'après al-Mawwāq : « مَا قَلَّ ». |
| 1493 | 98e | ʿUlaysh (21614/521) : « وَلَمْ يَأْتِ ». | **Corrigé** d'après al-Mawwāq : « وَلَمْ يَكُنْ آثِمًا ». |
| 1494 | 98f | « Le mort n'est pas impur » : Ibn al-Qaṣṣār (ʿUlaysh) ou Ibn Rushd (al-Mawwāq). | **Précisé** : la fiche suit al-Mawwāq. |

Total : 1 494 ; prochain n° = 1495. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p52.js, manifeste.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et parties 51 et 52) : 1 934 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 741 | B 1 741 | C 1 741 | D 1 741.
  - Unité 253 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 252 était C) ; aucune position répétée de suite ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `controle_site.py` : données de tout le site : 1 689 fiches, erreurs 0, anomalies 0 ; rendu des 160 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 254 = sal-01-21-98h, -98i, -98j, -98k, -99 (5 fiches : mort en mer, pleurs, parents non musulmans, mérite de la prière des morts), puis la synthèse du faṣl. Sources : Mawāhib t. 2, à partir de la p. 254 (Shamela 569/804) ; al-Dardīr / al-Dasūqī t. 1, p. 429–430 (Shamela 21604/428–429) ; al-Kharashī 91/500–501 ; al-Mawwāq à partir de 21611/805 ; ʿUlaysh à partir de 21614/522 ; at-Tawḍīḥ 14442/668. À la suite dans `sal-01-p52.js`.
À voir en 98k : al-Kharashī (91/500) écrit « لِجِهَةٍ مَخْصُوصَةٍ » là où al-Dardīr nie toute direction particulière.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb), option (b) proposée le 2026-12-24.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 253)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -20 ✓ | sal-01-21 : 01 à 98g ✓ (160 fiches sur 165)
Données : plan-p3.js v1.6 | manifeste.js v1.89 | glossaire-p3.js v2.52 | sal-01-p52.js v52.0 (≈ 55 Ko)
Quiz : A 1 741 | B 1 741 | C 1 741 | D 1 741 ; dernière réponse : B
Anomalies : 1 494 ; prochain n° = 1495 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 254 = sal-01-21-98h à -99 (5 fiches) et la synthèse du faṣl, dans sal-01-p52.js
Textes attendus : aucun (lecture sur Shamela)
```
