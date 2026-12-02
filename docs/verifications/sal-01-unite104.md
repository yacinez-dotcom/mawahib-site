# Rapport de vérification — unité 104 (2026-12-02)

**Unité :** sal-01-03-07, -08a, -08b, -09a, -09b, -09c (6 fiches)
**Source :** Mawāhib al-Jalīl, t. 1, p. 484–491 (Shamela 569, pages 483–490).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 204–207 (Shamela 21604, pages 203–206).
**Fichier :** nouvelle partie `data/lecons/sal/sal-01-p9.js` v9.0 (≈ 61 Ko) ; sal-01-p8.js est pleine.

## Découpage
- Segment 07 : une fiche (reprise en groupe, remplacement de l'imam, divergence pour celui qui prie seul).
- Segment 08 : 08a (seule une rakʿa complète compte ; 5 avis), 08b (saignement avant toute rakʿa : reprise sur la takbīr d'entrée, sauf le vendredi ; retour sans takbīr ; sens de « binā' »).
- Segment 09 : 09a (imam pensé fini : sur place ou au plus proche ; erreur sans effet ; La Mecque et Médine), 09b (imam pensé en prière ou doute : retour, même pour le tashahhud ; au lieu le plus proche ; sinon nullité), 09c (vendredi : retour dans tous les cas à l'entrée de la mosquée de départ ; al-Mughīra ; après une rakʿa seulement).

## Contrôles
1. **Traçabilité** : 140 fragments arabes cités, tous retrouvés (empreintes) dans 569/483–490, 21604/203–206 et les témoins 11355/30, 14605/60, 91/240, 21614/204. Seul « non trouvé » : le titre du bāb, cité dans l'en-tête du fichier (hors pages contrôlées).
2. **Attributions** : vérifiées une à une. Points à comparer relevés : avis contraire en 08a (al-Ḥaṭṭāb : Ibn Ḥabīb d'après Ibn al-Mājishūn, ou Ibn Maslama ; al-Dasūqī : Saḥnūn) ; avis « tout recommencer » en 08b (al-Ḥaṭṭāb : Ibn ʿAbd al-Ḥakam ; al-Dasūqī : Ibn ʿAbdūs).
3. **Statuts** : 07 — les deux avis sur celui qui prie seul sont « مَشْهُورَانِ » selon al-Ḥaṭṭāb (alerte explicative) ; muʿtamad non tranché pour lui (al-Dasūqī note la préférence de Khalīl pour le refus). 08a, 08b, 09a, 09b, 09c : muʿtamad confirmé par al-Dardīr / al-Dasūqī (08b : « وَهُوَ الْمُعْتَمَدُ »).
4. **Croisement** : 17 entrées « divergences » (concordances, compléments, points à comparer) ; le nombre de conditions de la reprise (six chez al-Ḥaṭṭāb, cinq chez al-Dardīr) est signalé en 07.
5. **Langue** : matn vocalisés ; termes nouveaux « إِحْرَام » (ihrâm), « جَامِع » (jâmiʿ) ajoutés à glossaire-p3.js v1.21 ; « اِسْتِخْلَاف », « مُوَالَاة », « فَذّ » déjà définis (glossaire.js, -p2, -p3), gardés dans les fiches seulement.
6. **Compréhension** : chaque règle pratique se lit seule ; renvois explicites vers les fiches 06e et 10.

## Anomalies
- **n° 886 — corrigé** : matn de 09, lemme « ص » de Mawāhib (569/486) « الْأَوَّلُ الْجَامِعُ » → « لِأَوَّلِ الْجَامِعِ » (commentaire d'al-Ḥaṭṭāb « قَوْلُهُ لِأَوَّلِ الْجَامِعِ » ; 11355/30, 14605/60, 91/240, 21614/204, 21604/206).
- **n° 887 — signalé, sans effet** : « مَكَانَهٌ » (569/488).
- Total : 887. Non résolus : 813, 829, 853, 854, 870, 877, 882.

## Contrôles techniques
- `node --check` : p9, plan.js v1.97, manifeste.js v1.45, glossaire-p3.js v1.21 : OK.
- `verif.js` : 6 fiches, A 6 | B 6 | C 6 | D 6, erreurs 0, doublons de glossaire 0.
- `quizstat.js` (cours) : A 720 | B 720 | C 720 | D 720. Première réponse de l'unité : C (fin d'unité 103 : B) ; aucune position répétée d'une question à l'autre ; dernière réponse : C.
- `controle_site.py` (copie de contrôle avec p9) : erreurs JS 0, quiz en échec 0, termes coupés 0.
- plan.js : 192 874 octets (limite 200 Ko) — décision à prendre avant quelques unités.

## Verdict
6 fiches `verifie`.
