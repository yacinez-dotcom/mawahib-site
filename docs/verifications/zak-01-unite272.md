# Rapport de vérification — unité 272 (2026-12-25) : l'or et l'argent, le minimum, la part à donner, l'argent d'un enfant, les pièces légères ou mêlées

**Unité :** fiches zak-01-03-01, -01b, -01c, -02, -03, -04, -05, -06 (8 fiches). Début du faṣl zak-01-03.
**Source :** Mawāhib al-Jalīl, t. 2, p. 290–295 (Shamela 569, pages 840–845). La phrase de 01, 01b et 01c y est imprimée sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 455–456 (Shamela 21604, pages 454–455).
**Témoins :** al-Kharashī et al-ʿAdawī (91/531–533) ; al-Mawwāq (21611/861–865) ; ʿUlaysh (21614/561–563) ; at-Tawḍīḥ (14442/723) ; Ibn ʿArafa (16968/405–408).

**Fichiers :**
- `data/lecons/zak/zak-01-p4.js` v1.2 ;
- `data/glossaire-p3.js` v2.68 (5 termes : دِينَار, رُبُعُ الْعُشْرِ, فُلُوس, وَلِيُّ الْيَتِيمِ, مَغْشُوش) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite272\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 40 fragments arabes cherchés par empreintes dans les pages lues : 38 trouvés. Les 2 autres :
   - « فَلَا خِلَافَ فِي سُقُوطِ الزَّكَاةِ » (03) : une lettre manquait dans la fiche ; citation corrigée d'après Mawāhib (569/844) et relue ;
   - « فِي وُجُوبِ الزَّكَاةِ » (03) : lecture proposée, signalée en alerte.
   Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Limites dites dans les fiches** : aucun texte lu ne donne de poids en grammes ni ne parle des billets ou des comptes en banque (alertes de 01 et 01c).
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches ; 03 : pour un écart léger, d'après al-Dasūqī.
   - **Mashhūr** : 03 (Mālik, Ibn al-Qāsim et Saḥnūn).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01c (surplus trop petit), 02 (parole attribuée à Mālik et refusée), 03 (sa lecture de Khalīl).
   - **Hukm** : `fard` 1, `wajib` 7.
4. **Divergences notables** :
   - 03 : l'écart de poids doit-il être petit (Mālik, al-Dasūqī) ou peut-il être grand (Ibn Ḥabīb, al-Lakhmī, Ibn al-Ḥājib) ;
   - 04, 06 : le métal médiocre qui perd du poids à l'affinage (al-Bājī, al-Kharashī contre al-Dardīr) ;
   - 05 : Ibn Rushd ne compte que le métal pur.
5. **Calculs** relus : 20 × 72 = 1 440 = 30 × 48 ; 150 + 50 = 200, un quarantième : 3,75 et 0,125 ; 120 + 70 = 190 ; 360 / 40 = 9 ; 40 / 40 = 1 ; 30 / 40 = 0,75 ; 300 moins un tiers : 200 ; 240 moins un tiers : 160 ; 250 / 2 = 125 ; 10 080 / 24 = 420 (Ibn ʿArafa).

## Anomalies n° 1620 à 1622

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1620 | 01b | ʿUlaysh (21614/561) : « تِسْعَةَ عَشَرَ دِينَارًا أَوْ عَشَرَةَ دَرَاهِمَ ». | **Précisé** : « وَعَشَرَةَ », lecture proposée. |
| 1621 | 03 | Mawāhib (569/844) : « فَلَا خِلَافَ فِي سُقُوطِ الزَّكَاةِ », contraire à la suite. | **Précisé** : « وُجُوبِ », lecture proposée, appuyée par tous les témoins. |
| 1622 | 05 | Al-Mawwāq (21611/865) : « مَشُوبَيْنِ بِنَجَاسَةٍ ». | **Précisé** : « بِنُحَاسٍ », lecture proposée. |

Total : 1 622 ; prochain n° = 1623. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` : 2 014 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 867 | B 1 867 | C 1 867 | D 1 867. Unité 272 : 32 questions, 8 par position ; première réponse : C ; dernière : B ; aucune position répétée.
- `controle_site.py` : 1 809 fiches, erreurs 0, anomalies 0 ; rendu des 117 pages de la zakât (115 fiches et 2 synthèses) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 05 relue à l'écran. (Une lettre corrigée ensuite dans 03 ; syntaxe et gabarit revérifiés.)

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 273 = zak-01-03-06b, -07, -08, -09, -10, -10b, -11, -12 (Mawāhib t. 2, p. 295–297 ; Shamela 569/845–847).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 272)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 8 fiches sur 53
Données : plan-p3.js v1.10 | manifeste.js v1.93 | glossaire-p3.js v2.68 | zak-01-p1 à -p3 (figés) | zak-01-p4.js v1.2
Quiz : A 1 867 | B 1 867 | C 1 867 | D 1 867 ; dernière réponse : B
Anomalies : 1 622 ; prochain n° = 1623 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 273 = zak-01-03-06b à -12, Mawāhib t. 2, p. 295–297
Textes attendus : aucun (lecture sur Shamela)
```
