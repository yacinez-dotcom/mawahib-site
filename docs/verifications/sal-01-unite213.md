# Rapport de vérification — unité 213 (2026-12-24) : la prière de la peur, le déroulement avec les deux groupes

**Unité :** fiches sal-01-17-05, -06, -07, -07b, -07c, -08, à la suite dans `sal-01-p43.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 186–187 (Shamela 569, pages 736–737) : lemmes 05, 06, 07 et 08 ; 07b et 07c sont absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 392–393 (Shamela 21604, pages 391–392).
**Témoins :**
- al-Kharashī et al-ʿAdawī (91/448–449) ;
- al-Mawwāq (21611/709–712) ;
- ʿUlaysh (21614/443–444) ;
- al-Dhakhīra (1717/819–820).

**Fichiers :**
- `data/lecons/sal/sal-01-p43.js` v43.3 (≈ 144 Ko) ;
- `data/glossaire-p3.js` v2.22, avec 3 termes (ثُلَاثِيَّة, دُعَاء, مُفَارَقَة) ;
- inchangés : plan-p3.js v1.0, manifeste.js v1.80, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite213\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8). Les trois anomalies nouvelles sont corrigées ou précisées.

## Contrôles
1. **Traçabilité** : 40 fragments arabes contrôlés par empreintes, livre par livre. 37 retrouvés directement ; 3 à la lecture d'al-Mawwāq (21611/711–712), leur dernier mot étant collé au suivant : « وَقَضَوْا هُمْ بَعْدَ سَلَامِهِ », « … وَسُورَةٍ فِي كُلِّ رَكْعَةٍ », « أَمْكَنُ فِي التَّحَرُّزِ ».
2. **Attributions** : chaque citation se trouve dans le livre auquel la fiche l'attribue. Une précision ajoutée à la relecture : en 07c, la récitation à voix haute la nuit est rattachée à ʿUlaysh.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les six fiches ; en 07, le mot figure chez al-Dardīr (« وَهُوَ الْمُعْتَمَدُ »).
   - **07** : Ibn al-Qāsim et Muṭarrif `mashhur`, Ibn Wahb, Ibn Kināna et Ibn ʿAbd al-Ḥakam `shadh`, selon les mots d'al-Ḥaṭṭāb.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 06, 07 et 08.
   - **Hukm** : `sunna` pour 05 à 07c (la manière de prier dans son ensemble) ; `makruh` pour 08 (la prière reste valable).
4. **Divergence notable** : 08, prier avec deux imams : al-Ḥaṭṭāb en conteste le fondement ; al-Dardīr, al-Dasūqī et ʿUlaysh tiennent la prière pour valable, mais déconseillée.
5. **Langue** : titres, titres arabes et matn repris du plan par script (6 sur 6) ; termes identiques au glossaire (0 écart).
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Anomalies n° 1300 à 1302

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1300 | 07 | Mawāhib (569/737) : « فِي غَيْرِ الثَّانِيَةِ ». | **Corrigé** en « فِي غَيْرِ الثُّنَائِيَّةِ », d'après al-Dasūqī et al-Kharashī. |
| 1301 | 07 | ʿUlaysh (21614/444) cite Ibn Wahb parmi les tenants des deux avis. | **Précisé** : Mawāhib, al-Dasūqī et al-Kharashī ne le citent que pour l'attente assise. |
| 1302 | 08 | Al-Dhakhīra (1717/819) attribue la déduction des deux imams à al-Bājī. | **Précisé** : Mawāhib, al-Mawwāq et al-Dasūqī l'attribuent à al-Lakhmī, que suit la fiche. |

Total : 1 302 ; prochain n° = 1303. Non résolus : 50, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : sal-01-p43.js, glossaire-p3.js : OK.
- `verif.js` : p43 (28 fiches, synthèse comprise), 1 823 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 479 | B 1 479 | C 1 479 | D 1 479.
  - Unité 213 (24 questions) : 6 par position ; première réponse : B (la dernière de l'unité 212 était A) ; aucune position répétée ; dernière réponse : D.
  - Chaque fiche a une mise en situation. Les 24 questions relues avec le choix désigné.
- `controle_site.py` : données de tout le site : 1 435 fiches de règles, erreurs 0, anomalies 0 ; rendu des 14 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
6 fiches `verifie`. Le renvoi de la fiche 02 à la fiche 08 est maintenant actif ; restent à écrire 08b, 08c et 13.

## Suite
Prochaine unité : 214 = sal-01-17-08b, -08c, -09, -09b, -10, -10b et -11 (7 fiches : la prière au plus fort du combat). Sources : Mawāhib t. 2, p. 187–188 (Shamela 569/737–738) ; al-Dardīr / al-Dasūqī t. 1, p. 393–394 (Shamela 21604/392–393) ; al-Kharashī 91/449–450 ; al-Mawwāq 21611/712–713 ; ʿUlaysh 21614/444–445 ; al-Dhakhīra 1717/822–824. À la suite dans `sal-01-p43.js`, ou dans une nouvelle partie `sal-01-p44.js` si la taille approche 190 Ko.

## ÉTAT DU PROJET — 2026-12-24 (fin de l'unité 213)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -16 ✓ | sal-01-17 : 01 à 08 ✓ (14 fiches sur 27)
Données : plan-p3.js v1.0 | manifeste.js v1.80 | glossaire-p3.js v2.22 | sal-01-p43.js v43.3 (≈ 144 Ko)
Quiz : A 1 479 | B 1 479 | C 1 479 | D 1 479 ; dernière réponse : D
Anomalies : 1 302 ; prochain n° = 1303 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 214 = sal-01-17-08b à -11 (7 fiches), Mawāhib t. 2, p. 187–188 ; al-Dardīr t. 1, p. 393–394
Textes attendus : aucun (lecture sur Shamela)
```
