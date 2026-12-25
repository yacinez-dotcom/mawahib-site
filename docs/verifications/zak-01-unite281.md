# Rapport de vérification — unité 281 (2026-12-25) : le nombre d'années, l'argent que l'on tarde à encaisser, les remboursements successifs

**Unité :** fiches zak-01-04-08, -09, -10, -10b, -10c, -11, -12 (7 fiches), à la suite dans `zak-01-p6.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 313–315 (Shamela 569, pages 863–865). Les segments 10b et 10c sont sans « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 468–469 (Shamela 21604, pages 467–468).
**Témoins :** al-Kharashī et al-ʿAdawī (91/545–547) ; al-Mawwāq (21611/886–887, 891–894) ; ʿUlaysh (21614/576–578).

**Fichiers :**
- `data/lecons/zak/zak-01-p6.js` v1.1 ;
- `data/glossaire-p3.js` v2.76 (2 termes : أَرْش, فِرَار) ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite281\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 37 fragments arabes cherchés par empreintes dans les pages lues : 36 trouvés ; 1 est une lecture proposée (« مُعَامَلَةً », n° 1647). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 09 : une formule impropre et un exemple absent des textes retirés de l'explication.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches ; contraire à la lettre de Khalīl en 10, où la règle pratique suit le muʿtamad. En 08 (retard volontaire) et en 12 (argent perdu sans négligence), les commentateurs divergent sur un cas particulier, et la fiche le dit.
   - **Mashhūr** : 10, 10c, 11. **Avis isolé (shādh)** : 11, d'après Ibn Bashīr.
   - **Hukm** : `wajib` 7.
4. **Divergences notables** :
   - 08 : retard volontaire : chaque année (Ibn al-Qāsim, al-Dardīr) ou une seule (al-Ḥaṭṭāb, Ibn ʿArafa selon al-ʿAdawī) ;
   - 10 : Ibn Rushd et Khalīl contre la Mudawwana ;
   - 10b : les deux avis ; al-Mughīra et Ibn al-Mājishūn ;
   - 10c : Ashhab ;
   - 12 : Ibn al-Mawwāz et al-Lakhmī.
5. **Calculs** relus : 40 au quarantième : 1 ; 24 : 0,6 ; 13 + 12 = 25 ; 9 + 15 = 24 ; 12 + 10 = 22 ; 14 + 8 = 22 ; 13 + 10 = 23 ; 6 + 9 = 15 ; 22 + 5 + 3 = 30 ; 5 au quarantième : un huitième ; 24 + 4 + 1 = 29.

## Anomalies n° 1647 et 1648

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1647 | 08 | Al-ʿAdawī (91/545) : « لِمَاضِي الْأَعْوَامِ لَهُ بِنَقِيضِ مَقْصُودِهِ ». | **Précisé** : un mot manque, sans doute « مُعَامَلَةً ». |
| 1648 | 12 | Mawāhib (569/865) : « مِمَّنْ قَبَضَهُ ». | **Précisé** : « مِنْ يَوْمِ قَبْضِهِ », lecture proposée d'après Ibn Bashīr (21611/894) et ʿUlaysh (21614/578). |

Total : 1 648 ; prochain n° = 1649. Non résolus : 52, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p6.js, glossaire-p3.js : OK. `verif.js` : 2 039 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 929 | B 1 929 | C 1 929 | D 1 929. Unité 281 : 28 questions, 7 par position ; première réponse : C ; dernière : A ; aucune position répétée.
- Contrôle du site : 1 869 fiches, erreurs 0, anomalies 0 ; rendu des 178 pages de la zakât (synthèses comprises) : termes coupés 0, quiz en échec 0, erreurs JS 0. Fiche 10 relue à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 282 = zak-01-04-13, -13b, -13c, -14, -14b, -14c, synthèse et audit de fin de faṣl (Mawāhib t. 2, p. 315–318 ; Shamela 569/865–868).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-25 (fin de l'unité 281)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.3 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 ✓ | zak-01-02 ✓ | zak-01-03 ✓ | zak-01-04 : 15 fiches sur 21
Données : plan-p3.js v1.13 | manifeste.js v1.95 | glossaire-p3.js v2.76 | zak-01-p1 à -p5 figés | zak-01-p6.js v1.1
Quiz : A 1 929 | B 1 929 | C 1 929 | D 1 929 ; dernière réponse : A
Anomalies : 1 648 ; prochain n° = 1649 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 282 = zak-01-04-13 à -14c, synthèse et audit du faṣl, Mawāhib t. 2, p. 315–318
Textes attendus : aucun (lecture sur Shamela)
```
