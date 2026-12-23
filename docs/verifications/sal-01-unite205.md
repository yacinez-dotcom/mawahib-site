# Rapport de vérification — unité 205 (2026-12-24) : sal-01-16-32 à -35 (la prière du vendredi : le lavage, ce qui est permis autour du sermon)

**Unité :** fiches sal-01-16-32, -32b, -33, -34, -34b, -34c, -34d et -35, dans une nouvelle partie `sal-01-p42.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 174–177 (Shamela 569, pages 724–727) : lemmes 32, 33, 34 et 35 ; 32b, 34b, 34c et 34d sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 384–386 (Shamela 21604, pages 383–385).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/439–440) ;
- al-Mawwāq (21611/692–695) ;
- ʿUlaysh (21614/432–434).

**Fichiers :**
- `data/lecons/sal/sal-01-p42.js` v42.0 (≈ 41 Ko), nouveau ;
- `data/manifeste.js` v1.78 (p42 déclaré) ;
- `data/glossaire-p3.js` v2.15, avec 3 termes (رَوَاح, غِذَاء, تَخَطٍّ) ;
- inchangés : plan-p2.js v1.19, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite205\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Trois anomalies nouvelles (n° 1277 à 1279), toutes corrigées d'après un témoin.

## Contrôles
1. **Traçabilité** : 59 fragments arabes contrôlés dans les pages citées ; aucun manquant. Ce contrôle porte sur les citations ; les paraphrases ont été relues sur les pages.
2. **Attributions** :
   - 32 : al-Lakhmī, al-Māzarī et Abū ʿImrān, par al-Ḥaṭṭāb ; Ibn al-Qāsim, Mālik et Ibn Wahb, par al-Dasūqī ; Ibn Abī Yaḥyā et Ibn Ḥabīb, par al-Mawwāq.
   - 32b : Mālik et Ibn Ḥabīb, par al-Mawwāq ; Ibn Muzayn, par al-Ḥaṭṭāb ; ʿAbd al-Bāqī, al-ʿAdawī et al-Bunānī, par al-Dasūqī.
   - 33 : Mālik et Ibn ʿArafa, par al-Ḥaṭṭāb et al-Mawwāq ; al-Burzulī et Ibn Nājī, par al-Ḥaṭṭāb.
   - 34 : Mālik, Ibn Ḥabīb, Abū Dāwūd, al-Khaṭṭābī et an-Nawawī, par al-Ḥaṭṭāb.
   - 34b : Ibn ʿAbd al-Barr et Ibn al-ʿArabī, par al-Mawwāq ; ʿAṭāʾ et Mujāhid, par al-Kharashī ; al-Bunānī, par al-Dasūqī.
   - 34c : Mālik, par al-Mawwāq ; al-Laqānī, par al-ʿAdawī.
   - 34d : Mālik, par al-Ḥaṭṭāb et al-Mawwāq ; Ibn Nājī, par al-Ḥaṭṭāb.
   - 35 : Mālik et Ibn Ḥabīb, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; en 34b, ce qui suit l'iqâma est présenté par deux voies, chacune préférée par certains.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 32, 32b, 34d et 35.
   - **Hukm** : `sunna` pour 32 et 32b ; `mubah` pour 33, 34, 34b, 34c et 34d (34d : contraire au mieux) ; `mandub` pour 35.
4. **Divergences notables** :
   - 32 : se laver et partir dès l'aube ; ressortir pour se laver.
   - 33 : enjamber après l'assise du prédicateur, déconseillé ou interdit.
   - 35 : permis ou recommandé ; voix basse ou un peu haute.
5. **Langue** : titres, titres arabes et matn repris du plan v1.19 par script (8 sur 8).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1277 à 1279

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1277 | 32 | Al-ʿAdawī (91/439) : Mālik dit « يُعْجِبُنِي ». | **Corrigé** d'après al-Dasūqī (21604/384) et ʿUlaysh (21614/432) : « لَا يُعْجِبُنِي ». |
| 1278 | 33 | Mawāhib (569/725) : « وَبِمَنْعِ جُلُوسِهِ التَّخَطِّي لِفُرْجَةٍ ». | **Corrigé** d'après al-Mawwāq (21611/694) : « يَمْنَعُ جُلُوسُهُ لَهَا التَّخَطِّيَ لِفُرْجَةٍ ». |
| 1279 | 34c | Al-Dasūqī (21604/384), phrase coupée : « أَيْ وَإِنْ كَانَ الِاسْتِئْذَانُ ». | **Corrigé** d'après ʿUlaysh (21614/433) : « وَالْأَوْلَى الِاسْتِئْذَانُ ». |

Total : 1 279 ; prochain n° = 1280. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274.

## Contrôles techniques
- `node --check` : sal-01-p42.js, glossaire-p3.js, manifeste.js : OK.
- `verif.js` (glossaires et p42) : 8 fiches, 1 791 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 427 | B 1 427 | C 1 427 | D 1 427.
  - Unité 205 (32 questions) : 8 par position ; première réponse : B (la dernière de l'unité 204 était D) ; aucune position répétée, jonctions comprises ; dernière réponse : A.
  - Chaque fiche a une mise en situation. Les 32 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 385 fiches de règles, erreurs 0, anomalies 0 ; rendu des 60 fiches sal-01-16 : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 206 = fiches sal-01-16-35b, -36, -36b, -37, -37b, -37c, -38 et -38b (éternuer, parler avec le prédicateur, puis les actes déconseillés ce jour-là), à la suite dans `sal-01-p42.js`. Sources : Mawāhib t. 2, p. 177–178 (Shamela 569/727–728) ; al-Dardīr / al-Dasūqī t. 1, p. 386–387 (Shamela 21604/385–386) ; al-Kharashī 91/440 et suivantes ; al-Mawwāq 21611/695 et suivantes ; ʿUlaysh 21614/434 et suivantes.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 205)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -15 ✓ | sal-01-16 : fiches 01 à 35 ✓ (60 sur 96)
Données : plan-p2.js v1.19 | manifeste.js v1.78 | glossaire-p3.js v2.15 | sal-01-p42.js v42.0 (≈ 41 Ko)
Quiz : A 1 427 | B 1 427 | C 1 427 | D 1 427 ; dernière réponse : A
Anomalies : 1 279 ; prochain n° = 1280 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1274)
Prochaine unité : 206 = sal-01-16-35b à -38b (8 fiches), Mawāhib t. 2, p. 177–178
Textes attendus : aucun (lecture sur Shamela)
```
