# Rapport de vérification — unité 319 (2026-12-26) : ce qui est recommandé au jeûneur (1)

**Unité :** fiches saw-01-02-01 à -05 (5 fiches). Unité courte : le passage d'al-Ḥaṭṭāb couvre 8 pages.
**Source :** Mawāhib al-Jalīl, t. 2, p. 396–403 (Shamela 569, pages 946–953).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 515–516 (Shamela 21604, pages 514–515).
**Témoins :** al-Kharashī et al-ʿAdawī (91/593–594) ; al-Mawwāq (21611/989–992) ; ʿUlaysh (21614/640–641).

**Fichiers :**
- `data/lecons/saw/saw-01-p2.js` v1.0 (nouveau, ≈ 28 Ko) ;
- `data/lecons/saw/saw-01-p1.js` v1.4 (deux voyelles corrigées dans des citations ; voir plus bas) ;
- `data/manifeste.js` v1.104 ;
- `data/glossaire-p3.js` v2.106 (5 termes : غِيبَة، فِطْر، سُحُور، وِصَال، ذُو الْحِجَّةِ) ; ≈ 189 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite319\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 5 fiches
1. **Traçabilité** : 25 fragments arabes cherchés par empreintes dans les pages lues : 25 trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 05, un nom d'auteur ajouté de mémoire retiré (le texte ne cite que le livre) ; la définition de « ghîba » ramenée à ce que disent les textes ; trois voyelles fautives de l'édition en ligne corrigées dans des citations (02, 03).
3. **Reprise de fiches antérieures** : la même relecture a trouvé deux voyelles du même genre dans saw-01-01-12 (« أَهَّلِ » → « أَهْلِ ») et saw-01-01-15 (« إِنَّ وَقَعَ » → « إِنْ وَقَعَ »). Corrigées ; aucun effet sur les règles.
4. **Statuts** : mashhūr : 03. Muʿtamad confirmé pour les cinq. Tarjīḥ d'al-Ḥaṭṭāb : 01, 02. `mandub` 5.
5. **Divergences** : 02 (à partir de quand compte le repas de la nuit), 04 (« l'année qui vient »), 05 (le pèlerin).

## Anomalies (3 nouvelles)
- 1856 (02) : Mawāhib 569/950, al-Lakhmī : « وَلَا خِلَافَ أَنَّ السُّحُورَ وَاجِبٌ » ; il manque sans doute « غَيْرُ », car al-Qāḍī ʿIyāḍ rapporte juste avant l'accord sur « recommandé, non obligatoire ». Résolue d'après le contexte.
- 1857 (02) : Mawāhib 569/950 « تَعْجِيلِ السُّحُورِ » → « تَأْخِيرِ » ; résolue d'après le matn.
- 1858 (05) : al-Dasūqī et al-ʿAdawī prêtent à al-Ḥaṭṭāb des valeurs différentes pour ces jours ; la fiche suit Mawāhib. Résolue.

Citée aussi : 1827 (05). Dernier n° 1858 (n° 1717 annulé), soit 1 857 anomalies ; prochain n° = 1859. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p1.js, saw-01-p2.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 126 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 157 | B 2 157 | C 2 156 | D 2 154. Unité 319 : 19 questions ; dernière réponse : B ; aucune position répétée. Les 19 réponses désignées ont été relues.
- Contrôle du site : 2 084 fiches chargées, erreurs 0, anomalies 0 ; rendu des 5 pages : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 02 regardée à l'écran avant les dernières retouches. Les pages de saw-01-01 n'ont pas été rendues de nouveau après la correction des deux voyelles.

## Verdict
5 fiches `verifie`.

## Renvois à résoudre
saw-01-06-04 et saw-01-06-05 (depuis 03).

## Suite
Prochaine unité : 320 = saw-01-02-06, -07, -08 (3 fiches ; passage long : 10 pages). Sources : Mawāhib t. 2, p. 403–413 (569/953–963) ; al-Dardīr / al-Dasūqī t. 1, p. 516 (21604/515) ; al-Kharashī à partir de 91/594 ; al-Mawwāq à partir de 21611/993 ; ʿUlaysh 21614/641–642.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 319)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 : 01 à 05 ✓ (5 fiches sur 22 ; 33 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.104 | glossaire-p3.js v2.106 | saw-01-p1.js v1.4 figé | saw-01-p2.js v1.0
Quiz : A 2 157 | B 2 157 | C 2 156 | D 2 154 ; dernière réponse : B
Anomalies : dernier n° 1858 (n° 1717 annulé) ; prochain n° = 1859 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 320 = saw-01-02-06 à -08 (3 fiches), Mawāhib t. 2, p. 403–413
Textes attendus : aucun (lecture sur Shamela)
```
