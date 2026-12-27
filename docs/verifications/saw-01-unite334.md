# Rapport de vérification — unité 334 (2026-12-27) : ce qui est permis au jeûneur, puis le voyage

**Unité :** fiches saw-01-06-01, -02, -02b, -03, -03b, -04, -05 (7 fiches). Début de la partie saw-01-06.
**Source :** Mawāhib al-Jalīl, t. 2, p. 442–445 (Shamela 569, pages 992–995).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534 (Shamela 21604, page 533).
**Témoins :** al-Kharashī et al-ʿAdawī (91/613–615) ; al-Mawwāq (21611/1034–1037) ; ʿUlaysh (21614/670–671).

**Fichiers :**
- `data/lecons/saw/saw-01-p6.js` v1.0 (nouveau, ≈ 39 Ko) ;
- `data/manifeste.js` v1.108 (ajout de ce fichier) ;
- `data/glossaire-p3.js` v2.117 (2 termes : خُلُوف, صَوْمُ الدَّهْرِ) ; ≈ 194 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite334\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 37 fragments arabes, tous retrouvés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 03, le conseil donné dans l'exemple est rapporté à l'explication d'Ibn Rushd ; 04, une remarque d'al-Dardīr rangée par erreur parmi celles d'al-Ḥaṭṭāb est passée dans les divergences ; 05, une raison prêtée à al-Ḥaṭṭāb a été reformulée.
3. **Segments sans « ص »** : 02b, 03b ; les fiches suivent al-Dardīr et les témoins, et le disent en alerte.
4. **Statuts** : mashhūr : 04 (al-Juzūlī), 05. Muʿtamad confirmé pour les sept. `mubah` 3 (01, 02, 02b), `mandub` 2 (03, 03b), `makruh` 1 (04), `wajib` 1 (05). En 02b, al-Dardīr dit « pas le meilleur choix » : le schéma n'a pas cette valeur, la fiche l'écrit en toutes lettres.
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 04, sur celui qui voyage exprès pour ne pas jeûner.
6. **Divergences** : 01 (l'après-midi), 03, 03b, 04, 05.
7. **Silences des textes, signalés en alerte** : le dentifrice et la brosse (01), le coup de chaleur (02), l'avion (04, 05).
8. **Cohérence** : saw-01-02-03 (jeûner en voyage est mieux), saw-01-03-10, saw-01-03-20, saw-01-04-12b, saw-01-05-02 et saw-01-05-05 relues ; aucune contradiction.

## Anomalies (3 nouvelles)
- 1890 (03) : Mawāhib 569/993 « فَالصَّوْمُ أَوْ الْفِطْرُ » ; al-Kharashī 91/614 « فَالْفِطْرُ وَالصَّوْمُ ». Le sens est d'alterner, selon al-ʿAdawī. Résolue.
- 1891 (02b) : « بِجِنَايَةٍ » (91/614) et « بِالْجِنَايَةِ » (21604/533) ; lire « جَنَابَةٍ ». Résolue.
- 1892 (02) : Mawāhib 569/992, « وَفِي مَجِّهَا أَكْرَهُ غَسْلَ الصَّائِمِ رَأْسَهُ فِي الْمَاءِ » : phrase obscure, sans doute coupée. Aucune règle n'en est tirée. **Non résolue.**

Dernier n° 1892 (n° 1717 annulé), soit 1 891 anomalies ; prochain n° = 1893. Non résolus : 56, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p6.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 148 termes.
- `quizstat.js` (tout le cours) : A 2 245 | B 2 243 | C 2 242 | D 2 238. Unité 334 : 24 questions ; dernière réponse : D. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 180 fiches chargées, erreurs 0, anomalies 0 ; rendu des 7 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-01-06-04 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 335 = saw-01-06-06 à -08d. Sources : Mawāhib t. 2, p. 445–448 (569/995–998) ; al-Dardīr / al-Dasūqī t. 1, p. 534–536 (21604/533–535) ; al-Kharashī 91/614–615 ; al-Mawwāq à partir de 21611/1037 ; ʿUlaysh à partir de 21614/671.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 334)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -05 ✓ | saw-01-06 : 01 à 05 ✓ (7 fiches sur 23) | bāb saw-01 : 129 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.108 | glossaire-p3.js v2.117 | saw-01-p1 à p5 figés | saw-01-p6.js v1.0
Quiz : A 2 245 | B 2 243 | C 2 242 | D 2 238 ; dernière réponse : D
Anomalies : dernier n° 1892 (n° 1717 annulé) ; prochain n° = 1893 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 335 = saw-01-06-06 à -08d, Mawāhib t. 2, p. 445–448
Textes attendus : aucun (lecture sur Shamela)
```
