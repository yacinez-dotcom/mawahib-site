# Rapport de vérification — unité 273 (2026-12-25) : être propriétaire, attendre une année ; l'argent que l'on n'a pas chez soi

**Unité :** fiches zak-01-03-06b, -07, -08, -09, -10, -10b, -11, -12 (8 fiches). Suite du faṣl zak-01-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 295–297 (Shamela 569, pages 845–847). Le segment 10b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 456–458 (Shamela 21604, pages 455–457).
**Témoins :** al-Kharashī et al-ʿAdawī (91/533–534) ; al-Mawwāq (21611/866–869) ; ʿUlaysh (21614/563–565). At-Tawḍīḥ est cité d'après Mawāhib.

**Fichiers :**
- `data/lecons/zak/zak-01-p4.js` v1.3 (≈ 165 Ko ; **figé** : les fiches suivantes iront dans `zak-01-p5.js`) ;
- `data/glossaire-p3.js` v2.69 (5 termes : مُدِير, مُحْتَكِر, مَدْفُونَة, لُقَطَة, ضَمَان) ;
- `data/plan-p3.js` v1.11 (commentaires seulement : voir ci-dessous) ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite273\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Correction du plan
Le squelette (unité 271) disait le segment 06b absent du « ص ». Il y est, sous la forme « ص. (إن تم الملك) », avec un point qui avait trompé le relevé automatique. Le faṣl compte donc 39 lemmes et 13 segments sans « ص ». Titres et identifiants inchangés.

## Contrôles
1. **Traçabilité** : 46 fragments arabes cherchés par empreintes dans les pages lues : 44 trouvés. Les 2 autres :
   - 06b, ʿUlaysh : deux voyelles longues mal recopiées ; citation corrigée, « عَلَى حَائِزٍ نِصَابًا », et relue ;
   - 10b, al-Dasūqī : phrase à cheval sur deux pages (21604/456–457), vérifiée par lecture.
   Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** :
   - 10b : l'avis de Mālik était présenté comme abandonné ; le texte parle d'une autre transmission. Corrigé.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 08 (chaque année), 10, 11 et 12 (une seule année).
   - **Rājiḥ** : 10b (« أَصَحُّ الْأَقْوَالِ فِي النَّظَرِ », Ibn Rushd).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 06b (cause plutôt que condition), 10 (le voleur qui a de quoi rembourser), 11 (perdu, ramassé ou non).
   - **Hukm** : `wajib` pour les huit.
4. **Divergences notables** :
   - 08 : retire-t-on ce que l'on a donné ; ce qu'Ibn Nāfiʿ a transmis ;
   - 10b : l'or oublié dans sa propre maison ;
   - 12 : le propriétaire qui vend et rachète sans cesse, question laissée ouverte par al-Dasūqī et ʿUlaysh.
5. **Limite dite dans la fiche 08** : les textes parlent d'un dépôt gardé tel quel par une personne, et non des comptes en banque.
6. **Calculs** relus : 30 / 40 = 0,75 ; 40 / 40 = 1, puis 39 / 40 ; 20 / 40 = 0,5, reste 19,5 ; 24 / 40 = 0,6.

## Anomalies n° 1623 et 1624

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1623 | 08 | Mawāhib (569/845) : « هَذَا اعْتِرَافٌ ». | **Corrigé** d'après al-Mawwāq (21611/867) : « إغْرَاقٌ ». |
| 1624 | 09 | ʿUlaysh (21614/564) : « أَخَّرَهَا لَعَلَّهُ ». | **Précisé** : « لِعِلْمِهِ », lecture proposée, appuyée par al-Dardīr. |

Total : 1 624 ; prochain n° = 1625. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` : 2 019 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 875 | B 1 875 | C 1 875 | D 1 875. Unité 273 : 32 questions, 8 par position ; première réponse : C ; dernière : B ; aucune position répétée.
- `controle_site.py` : 1 817 fiches, erreurs 0, anomalies 0 ; rendu des 125 pages de la zakât (123 fiches et 2 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 08 relue à l'écran. (Cinq formulations corrigées ensuite, dans 06b, 08 et 10b ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 274 = zak-01-03-13, -14, -15, -15b, -15c, -16, -17, -18 (Mawāhib t. 2, p. 297–299 ; Shamela 569/847–849), dans une nouvelle partie `zak-01-p5.js` (à ajouter au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 273)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 16 fiches sur 53
Données : plan-p3.js v1.11 | manifeste.js v1.93 | glossaire-p3.js v2.69 | zak-01-p1 à -p4 (figés ; p4 v1.3)
Quiz : A 1 875 | B 1 875 | C 1 875 | D 1 875 ; dernière réponse : B
Anomalies : 1 624 ; prochain n° = 1625 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 274 = zak-01-03-13 à -18, Mawāhib t. 2, p. 297–299
Textes attendus : aucun (lecture sur Shamela)
```
