# Rapport de vérification — unité 276 (2026-12-25) : le gain d'un commerce, puis l'argent nouveau

**Unité :** fiches zak-01-03-24, -24b, -25, -26, -27, -28, -29, -29b (8 fiches), à la suite dans `zak-01-p5.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 301–304 (Shamela 569, pages 851–854). Le segment 24b est absent du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 461–464 (Shamela 21604, pages 460–463).
**Témoins :** al-Kharashī et al-ʿAdawī (91/537–540) ; al-Mawwāq (21611/875–878) ; ʿUlaysh (21614/569–571).

**Fichiers :**
- `data/lecons/zak/zak-01-p5.js` v1.2 ;
- `data/glossaire-p3.js` v2.72 (3 termes : رِبْح, غَلَّة, عَطِيَّة) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite276\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 46 fragments arabes cherchés par empreintes dans les pages lues : 46 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction en cours de rédaction** : 27 et 29 : « fawâ'id » est déjà au glossaire avec un autre sens (« remarques utiles ») ; le terme est retiré du vocabulaire de ces fiches, expliqué dans le texte de la fiche 27 et signalé en alerte.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les huit fiches.
   - **Mashhūr** : 24, 24b, 25, 26, 29b.
   - **Hukm** : `wajib` 8.
4. **Divergences notables** :
   - 24 : Ibn ʿAbd al-Ḥakam : nouvelle année pour le gain ;
   - 24b : Ashhab ;
   - 25 : l'avis d'Ashhab est rapporté de deux façons ;
   - 26 : Ibn al-Qāsim, al-Mughīra et Ashhab, sur le moment où le gain est censé exister ;
   - 29b : Ibn Maslama, dont l'avis est jugé plus logique dans at-Tawḍīḥ.
5. **Calculs** relus : 24 au quarantième : 0,6 ; 50 − 20 = 30, et 130 − 100 = 30 : 0,75 ; 15 + 5 = 20 : 0,5 ; 16 + 6 = 22 ; 25 : 0,625 ; 5 + 5 + 10 = 20 ; 12 + 15 = 27.

## Anomalies n° 1629 à 1631

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1629 | 25 | Al-Mawwāq (21611/876) : « وَتَجَرَ فِيهَا مِنْ يَوْمِ تَسَلَّفَ الدَّنَانِيرَ » au milieu d'un achat à crédit. | **Précisé** : mots déplacés, venant sans doute de la phrase d'Ibn Rushd qui précède. |
| 1630 | 26 | Al-Mawwāq (21611/877) : « وَلَوْ أَنْفَقَ الْخَمْسَةَ عَشَرَ ». | **Corrigé** d'après al-Kharashī (91/539) : « الْخَمْسَةَ ». |
| 1631 | 29b | Al-Dasūqī (21604/462) : « إلَّا إذَا انْقَضَتْ الْأُولَى ». | **Précisé** : « نَقَصَتْ », d'après le matn expliqué. |

Total : 1 631 ; prochain n° = 1632. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p5.js, glossaire-p3.js : OK. `verif.js` : 2 032 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 899 | B 1 899 | C 1 899 | D 1 899. Unité 276 : 32 questions, 8 par position ; première réponse : B ; dernière : A ; aucune position répétée.
- Contrôle du site : 1 841 fiches, erreurs 0, anomalies 0 ; rendu des 149 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 29b relue à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 277 = zak-01-03-30 et suivantes (deux rentrées d'argent devenues trop petites, puis ce que rapportent les biens ; à partir de Mawāhib t. 2, p. 304 ; Shamela 569/854).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 276)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 : 40 fiches sur 53
Données : plan-p3.js v1.11 | manifeste.js v1.94 | glossaire-p3.js v2.72 | zak-01-p1 à -p4 figés | zak-01-p5.js v1.2
Quiz : A 1 899 | B 1 899 | C 1 899 | D 1 899 ; dernière réponse : A
Anomalies : 1 631 ; prochain n° = 1632 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 277 = zak-01-03-30 et suivantes, Mawāhib t. 2, p. 304 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
