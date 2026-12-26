# Rapport de vérification — unité 313 (2026-12-26) : fin du faṣl zak-01-08 et du livre de la zakât, synthèse et audit

**Unité :** fiches zak-01-08-14, -15, -15b, -16, -17, -18 (6 fiches) et synthèse zak-01-08-syn (tableau des 26 règles, quiz de 10 questions), à la suite dans `zak-01-p12.js`. **Le faṣl zak-01-08 (la zakât al-fitr) et le livre de la zakât sont terminés.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 375–377 (Shamela 569, pages 925–927). Segment sans « ص » : 15b ; en partie : 14.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 508–509 (Shamela 21604, pages 507–508).
**Témoins :** al-Kharashī et al-ʿAdawī (91/586–587) ; al-Mawwāq (21611/968–971) ; ʿUlaysh (21614/628–629).

**Fichiers :**
- `data/lecons/zak/zak-01-p12.js` v1.3 (≈ 152 Ko) ; figé ;
- `data/glossaire-p3.js` v2.101 (1 terme : شُحّ) ; ≈ 186 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite313\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 6 fiches
1. **Traçabilité** : 36 fragments arabes. 35 cherchés par empreintes dans les pages lues, 34 trouvés ; le 35e, « لَمْ يَقْضِهَا », est une lecture proposée (n° 1817). Le 36e, « يَقْضِيهَا », ajouté ensuite, a été lu directement chez al-Dasūqī (21604/508). Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 16, une phrase allait au-delà des textes (la garde jusqu'à la fête) : supprimée. 15, une erreur fréquente parlait de dettes, sans appui : remplacée. 18, l'avis rapporté par al-Mawwāq (pas à celui qui possède le minimum) manquait : ajouté aux divergences ; et l'alerte précise comment al-Ḥaṭṭāb résume al-Lakhmī.
3. **Statuts** : muʿtamad confirmé pour les six ; en 15, seulement pour celui qui n'a pas les moyens : par habitude, l'avis de Khalīl est jugé faible. Mashhūr : 18 ; rājiḥ : 15 (Ibn ʿArafa), 16 (al-Lakhmī), 18 (ash-Shāmil). Tarjīḥ d'al-Ḥaṭṭāb : 16. `mubah` 4 (14, 15, 15b, 16), `wajib` 2 (17, 18).
4. **Divergences** : 14 (vaut-il mieux une mesure par pauvre ?), 15 (manger moins bien par humilité), 15b (perte avant la fête ; al-Bājī), 18 (celui qui possède le minimum ; transport ; huit catégories).
5. **Époque** : 18 porte « droit ancien » pour la condition d'être libre.
6. **Calculs** relus : 4 personnes × 2 ans = 8 mesures ; 3 ans × 1 = 3 mesures.

## Audit de fin de faṣl
- **Plan et fiches** : 26 segments, 26 fiches, toutes `verifie` ; titres et titres arabes identiques au plan. Termes identiques au glossaire (0 écart). Aucun renvoi vers une fiche absente.
- **Anomalies du faṣl** : n° 1803 à 1818, toutes citées dans une fiche au moins.
- **Statuts du faṣl** : `wajib` 13, `mandub` 7, `mubah` 6.
- **Muʿtamad** : confirmé pour 24 fiches, parfois en partie (15) ; non tranché en 04 ; différent d'al-Ḥaṭṭāb en 05b. **Tarjīḥ d'al-Ḥaṭṭāb** : 01, 05, 05b, 13b, 16.
- **Quiz du faṣl** : 115 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.

## Contrôle du livre de la zakât (zak-01, 8 fuṣūl)
- 357 segments au plan, 357 fiches, 8 synthèses, 1 500 questions ; 0 écart de titre, 0 écart de glossaire ; toutes les fiches `verifie` (les synthèses des fuṣūl 01 à 05, plus anciennes, n'ont pas ce champ).
- 5 renvois signalés dans le faṣl 04 : ils visent « le faṣl précédent » ; quatre ont été relus et sont justes ; le cinquième (04-01, vers 27) n'a pas été relu.
- **Limite** : contrôle de cohérence entre les fichiers. Les citations des unités passées n'ont pas été recherchées de nouveau. Le rendu à l'écran de toutes les pages du livre a été lancé, mais arrêté avant la fin (plus de 9 minutes) : seules les 27 pages du faṣl 08 ont été rendues dans cette unité.

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 06 ; 01 ; 02 ; 05 ; 07 ; 12 ; 13b ; 15b ; 17 ; 18.

## Anomalies (3 nouvelles, n° 1816 à 1818)
- 1816 (17) : al-Mawwāq « الْوَاحِدُ » → « الْوَاجِدُ » (Mawāhib) ; résolue.
- 1817 (17) : Mawāhib 569/927 « وَمَنَعَ أَيْسَرَ … لَمْ يَقْبِضْهَا » → « وَمَنْ أَيْسَرَ … لَمْ يَقْضِهَا » (al-Dasūqī) ; résolue.
- 1818 (18) : auteurs des deux avis sur le pauvre, donnés à l'inverse selon les livres ; non résolue, sans effet sur la règle.

Dernier n° employé : 1818 (n° 1717 annulé), soit 1 817 anomalies ; prochain n° = 1819. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : tous les fichiers `data/*.js` et `zak/*.js` : OK. `verif.js` : erreurs 0, doublons 0 ; 2 109 termes.
- `quizstat.js` (tout le cours) : A 2 123 | B 2 123 | C 2 123 | D 2 123. Unité 313 : 34 questions ; dernière réponse : C. Les 34 réponses désignées ont été relues.
- Contrôle du site : 2 051 fiches chargées, erreurs 0, anomalies 0 ; rendu des 27 pages du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
6 fiches `verifie` et synthèse faite. Faṣl zak-01-08 et livre de la zakât terminés.

## Suite
Prochaine unité : 314 = squelette du Kitāb al-Ṣiyām (le jeûne), préfixe `saw`, dans un nouveau `data/plan-p4.js` (à ajouter au manifeste). Source : Mawāhib t. 2, à partir de la p. 377 (Shamela 569/927) ; al-Dardīr / al-Dasūqī t. 1, à partir de la p. 509 (21604/508).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 313)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01 : 8 fuṣūl ✓ (357 fiches et 8 synthèses)
Données : plan-p3.js v1.21 | manifeste.js v1.101 | glossaire-p3.js v2.101 | zak-01-p1 à -p12 figés (p12 v1.3)
Quiz : A 2 123 | B 2 123 | C 2 123 | D 2 123 ; dernière réponse : C
Anomalies : dernier n° 1818 (n° 1717 annulé) ; prochain n° = 1819 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 314 = squelette du Kitāb al-Ṣiyām (saw), Mawāhib t. 2, à partir de la p. 377
Textes attendus : aucun (lecture sur Shamela)
```
