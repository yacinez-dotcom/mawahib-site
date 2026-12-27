# Rapport de vérification — unité 341 (2026-12-27) : la retraite à la mosquée, ce qu'elle est et ce qu'elle demande

**Unité :** fiches saw-02-01-01, -01b, -02, -03, -04, -05, -06, -07 (8 fiches). Début du bāb saw-02.
**Source :** Mawāhib al-Jalīl, t. 2, p. 454–456 (Shamela 569, pages 1004–1006).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 541–543 (Shamela 21604, pages 540–542).
**Témoins :** al-Kharashī et al-ʿAdawī (91/620–622) ; al-Mawwāq (21611/1051–1054) ; ʿUlaysh (21614/685–687).

**Fichiers :**
- `data/lecons/saw/saw-02-p1.js` v1.0 (nouveau, ≈ 40 Ko) ;
- `data/manifeste.js` v1.110 (ajout de ce fichier) ;
- `data/glossaire-p3.js` v2.122 (1 terme : اِعْتِكَاف) ; ≈ 196 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite341\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : les fragments arabes des huit fiches ont été cherchés par outil dans les pages lues, et constatés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 01, « chaque année » retiré (al-Kharashī dit que le Prophète ne le faisait pas toujours) ; une erreur fréquente sans appui dans les textes remplacée ; l'écart sur Ibn ʿAbd al-Barr ajouté. 02, une parole attribuée à Mālik rendue à al-Majmūʿa. 07, pour un autre proche, on n'a pas le droit de sortir : formulation précisée.
3. **Segment sans « ص » propre** : 01b ; la fiche le dit en alerte.
4. **Statuts** : mashhūr : 01, 02, 03, 06. Muʿtamad confirmé pour les huit. `mandub` 1, `mubah` 1 (03), `wajib` 6.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 06, celui qui ne sort pas pour le vendredi commet une faute, mais sa retraite n'est pas perdue. Al-Dardīr dit de même.
6. **Divergences** : 01 (l'avis est-il écrit comme répandu ? ; Ibn ʿAbd al-Barr), 02, 03, 04 (la Kaʿba), 05 (le parvis), 06 (le malade retardé), 07 (celui qui ne sort pas).
7. **Santé et ton** : 02 ne pousse personne à jeûner contre un avis médical ; 07 garde un ton doux.
8. **Choix de rédaction signalés en alerte** : 02 (venir prier sans retraite), 03 (la comparaison avec les ablutions). Silences des textes signalés : 01b, 04, 07.

## Anomalies (5 nouvelles)
- 1929 (01) : définition d'Ibn ʿArafa, Mawāhib « نَاجِزَةٍ », al-Kharashī « قَاصِرَةٍ » ; al-ʿAdawī et ʿUlaysh suivent le second texte. Résolue.
- 1930 (01) : ʿUlaysh 21614/685 « لِعَارِضَةِ سُنَّةٍ » ; lire « الْعَارِضَةِ سُنَّةٌ » (Mawāhib). Résolue.
- 1931 (05) : al-Kharashī 91/621 « فَالْجَامِعُ مَعَ تَصِحُّ » ; lire « مِمَّا تَصِحُّ ». Résolue.
- 1932 (07) : Mawāhib 569/1006 « مَرَضَ الْأَبَوَيْنِ لَا يَخْرُجُ لَهُ » ; il manque « أَحَدِ », d'après la phrase précédente. Résolue.
- 1933 (07) : Mawāhib 569/1006 « الْغُرَمَاءِ أَوْ الْهَرَمِيِّ » ; lire « الْغَرْقَى وَالْهَدْمَى » (al-Kharashī). Résolue.

Citée aussi : 1909 (05). Dernier n° 1933 (n° 1717 annulé), soit 1 932 anomalies ; prochain n° = 1934. Non résolus : 58, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-02-p1.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 154 termes.
- `quizstat.js` (tout le cours) : A 2 279 | B 2 277 | C 2 277 | D 2 273. Unité 341 : 24 questions ; dernière réponse : D. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 218 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-02-01-05 regardée à l'écran.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 342 = saw-02-01-08 à -11b (8 fiches), synthèse et audit de la partie, ou deux unités si la partie est trop longue. Sources : Mawāhib t. 2, p. 456–457 ; al-Dardīr / al-Dasūqī à partir de 21604/542 ; al-Kharashī 91/622 ; al-Mawwāq 21611/1054 ; ʿUlaysh 21614/687.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 341)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01 ✓ (159 fiches) | saw-02-01 : 01 à 07 ✓ (8 fiches sur 16) | bāb saw-02 : 8 sur 62
Données : plan-p4.js v1.1 | manifeste.js v1.110 | glossaire-p3.js v2.122 | saw-01-p1 à p7 figés | saw-02-p1.js v1.0
Quiz : A 2 279 | B 2 277 | C 2 277 | D 2 273 ; dernière réponse : D
Anomalies : dernier n° 1933 (n° 1717 annulé) ; prochain n° = 1934 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 342 = saw-02-01-08 à -11b
Textes attendus : aucun (lecture sur Shamela)
```
