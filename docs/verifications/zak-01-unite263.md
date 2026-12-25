# Rapport de vérification — unité 263 (2026-12-25) : le collecteur, son départ et son passage

**Unité :** fiches zak-01-01-42, -42b, -43, -44, -45, -46, -47 (7 fiches), à la suite dans `zak-01-p2.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 269–273 (Shamela 569, pages 819–823). Le segment 42b est absent du « ص », mais commenté par al-Ḥaṭṭāb.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 443–444 (Shamela 21604, pages 442–443).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/515–518) ;
- al-Mawwāq (21611/831–834) ;
- ʿUlaysh (21614/542–545) ;
- at-Tawḍīḥ (14442/810–811, 814) ;
- Ibn ʿArafa, al-Mukhtaṣar al-fiqhī (16968/470–471, 473, 475).

**Fichiers :**
- `data/lecons/zak/zak-01-p2.js` v1.3 (≈ 170 Ko ; à figer : l'unité 264 ouvrira `zak-01-p3.js`) ;
- `data/glossaire-p3.js` v2.61 (2 termes : « الثُّرَيَّا », « ثُلُث ») ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite263\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les dix anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 60 fragments arabes cherchés par empreintes dans les pages lues. 57 trouvés. Les trois autres :
   - « غَيَّبَ مَالَهُ » (42) et « اخْتِيَارًا لِغَيْرِ عُذْرٍ » (47) : lectures corrigées, signalées en alerte ;
   - « وَمَا قَالَهُ اللَّخْمِيُّ ظَاهِرٌ » (44) : lu sur la page 569/822, où le mot est collé au « ص » suivant.
   - Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 43 : l'exemple donnait une fille pour seule héritière ; remplacé par un fils ;
   - 44 : l'exemple précise que le défunt savait ne rien devoir encore (réserve d'al-Lakhmī) ;
   - 47 : ar-Rajrājī dit qu'il « ne devrait pas » y avoir de désaccord, et non qu'il n'y en a pas.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; 42 : al-Dasūqī emploie le mot même.
   - **Mashhūr** : 42b (condition d'obligation) ; 45 (Ibn al-Ḥājib).
   - **Rājiḥ** : 46 (jugement d'al-ʿAdawī) ; 47 (« المختار », choix d'al-Lakhmī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 42, l'année perdue l'est vraiment, contre Ibn ʿArafa ; 44, il approuve la réserve d'al-Lakhmī. En 47, « وَهُوَ الظَّاهِرُ » est ambigu : aucun tarjīḥ retenu, signalé en alerte.
   - **Hukm** : `wajib`, sauf 47 : `mubah` (« وَجَازَ ابْتِدَاءً »).
4. **Divergences notables** :
   - 42b : bête égorgée après l'arrivée du collecteur ;
   - 44 : demande faite en croyant la zakât due ; cas où aucun collecteur ne passe ;
   - 46 : point de départ de l'année si le minimum est atteint par un achat ou un don ;
   - 47 : absence du collecteur sans excuse.
5. **Langue** : titres et matn repris du plan par script. Termes identiques au glossaire (0 écart).
6. **Portée** : 42b et 45 disent clairement ce que fait un éleveur là où aucun collecteur ne passe.

## Anomalies n° 1553 à 1562

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1553 | 42 | Mawāhib (569/821) : « أَنَّهُ عَيْنُ مَالِهِ ». | **Précisé** : « غَيَّبَ مَالَهُ », lecture proposée d'après le sens. |
| 1554 | 42 | ʿUlaysh (21614/543) : « بَشَمْسَ ». | **Corrigé** d'après Mawāhib et al-Dardīr : « بَشَنْسَ ». |
| 1555 | 42b | At-Tawḍīḥ (14442/810) : « أو في الأداب ». | **Corrigé** : « الأداء ». |
| 1556 | 43 | Al-Kharashī (91/517) : « وَإِذَا فَرَغْنَا ». | **Corrigé** d'après at-Tawḍīḥ : « فَرَّعْنَا ». |
| 1557 | 43 | ʿUlaysh (21614/543) : « يَسْتَقْبِلُ الْوَارِثَ ». | **Corrigé** : « الْوَارِثُ ». |
| 1558 | 44 | Mawāhib (569/822) : « كَأَنْ يَعْتَقِدَ ». | **Précisé** : « كَانَ يَعْتَقِدُ », lecture proposée, appuyée par al-Dasūqī. |
| 1559 | 45 | Al-Kharashī (91/517) : « بَلْ وَلَا عَلَى أَنَّهُ شَرْطُ صِحَّةٍ ». | **Corrigé** d'après Mawāhib : « بَلْ وَعَلَى » ; la négation renversait le sens. |
| 1560 | 47 | Mawāhib (569/823) : « اخْتِيَارَ الْغَيْرِ عُذِرَ ». | **Corrigé** d'après al-Kharashī : « اخْتِيَارًا لِغَيْرِ عُذْرٍ ». |
| 1561 | 47 | Mawāhib (569/823) : « لَا تُجْزِئُهُ وَاخْتَارَهُ ». | **Corrigé** d'après Ibn ʿArafa (16968/473) : « وَاخْتِيَارِهِ » ; la faute prêtait à al-Lakhmī l'avis contraire. |
| 1562 | 47 | At-Tawḍīḥ (14442/814) : « تخلفت السعادة ». | **Corrigé** : « السعاة ». |

Total : 1 562 ; prochain n° = 1563. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p2.js, glossaire-p3.js : OK.
- `verif.js` (glossaire et fiches de la zakât) : 1 986 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 809 | B 1 809 | C 1 809 | D 1 809.
  - Unité 263 (28 questions) : 7 par position ; première réponse : B (la dernière de l'unité 262 était D) ; dernière réponse : D ; aucune position répétée. Les 28 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 755 fiches, erreurs 0, anomalies 0 ; rendu des 61 fiches de la zakât : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 264 = zak-01-01-48, -49, -50, -50b, -51, -52, -53, -53b (8 fiches, puis la synthèse du faṣl : le retour du collecteur, celui qui fuit la zakât, les nombres qui changent, les révoltés). Sources : Mawāhib t. 2, à partir de la p. 273 (Shamela 569/823–827) ; al-Dardīr / al-Dasūqī t. 1, p. 445–447 (21604/444–446) ; al-Kharashī à partir de 91/518 ; al-Mawwāq à partir de 21611/835 ; ʿUlaysh à partir de 21614/545 ; at-Tawḍīḥ 14442/811–816 ; Ibn ʿArafa 16968/471–474. Dans une nouvelle partie `zak-01-p3.js` (à ajouter au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 263)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 : 01 à 47 ✓ (61 fiches sur 69)
Données : plan-p3.js v1.8 | manifeste.js v1.91 | glossaire-p3.js v2.61 | zak-01-p1.js v1.3 (figé) | zak-01-p2.js v1.3
Quiz : A 1 809 | B 1 809 | C 1 809 | D 1 809 ; dernière réponse : D
Anomalies : 1 562 ; prochain n° = 1563 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 264 = zak-01-01-48 à -53b (8 fiches) et synthèse du faṣl, Mawāhib t. 2, à partir de la p. 273
Textes attendus : aucun (lecture sur Shamela)
```
