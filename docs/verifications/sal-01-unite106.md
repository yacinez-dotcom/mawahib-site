# Rapport de vérification — unité 106 (2026-12-02) : fin du faṣl sal-01-03, synthèse et audit des n° 885 à 892

**Unité :** sal-01-03-14a, -14b, -15a, -15b et fiche de synthèse sal-01-03-syn.
**Source :** Mawāhib al-Jalīl, t. 1, p. 486 et 495–497 (Shamela 569, pages 485 et 494–496).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 208–210 (Shamela 21604, pages 207–209).
**Fichier :** `data/lecons/sal/sal-01-p9.js` v9.2 (≈ 158 Ko) ; plan.js v1.99 ; glossaire-p3.js v1.23.

## Découpage
- 14a : le vomissement involontaire (pur, léger, non ravalé) n'annule pas la prière ; volontaire, impur ou ravalé exprès, il l'annule ; sortir se laver l'annule.
- 14b : le liquide acide qui remonte de l'estomac (qals) suit la même règle.
- 15a : reprise et rattrapage dans la même prière : la reprise d'abord ; s'asseoir à la dernière rakʿa de l'imam (cas du saignement de nez).
- 15b : le résident derrière un imam en voyage ; la prière de la peur en ville.
- Synthèse du faṣl (32 fiches, de 01a à 15b) : 8 questions, renvois aux fiches.

## Contrôles
1. **Traçabilité** : 80 fragments (fiches nouvelles et alertes modifiées) ; tous retrouvés dans 569/484–496, 21604/207–209, 11355/30, 14605/61, 91/241 et 16968/48. Contrôle par source : les fragments absents de Mawāhib sont attribués à al-Dardīr, à al-Dasūqī, au Mukhtaṣar seul, à al-Kharashī ou à Ibn ʿArafa. Une lecture proposée qui n'était pas dans la source a été retirée des guillemets (alerte n° 892).
2. **Matn de 15** : Mawāhib ne cite en lemme que « قَدَّمَ الْبِنَاءَ … ثَانِيَتَهُ » ; le début du segment est donné d'après al-Dardīr (vocalisé), conforme au Mukhtaṣar seul et à Ibn Ghāzī (alerte en 15a).
3. **Attributions** : al-Ḥaṭṭāb ne nomme ici ni Saḥnūn (rattrapage d'abord) ni Ibn Ḥabīb (pas d'assise) ; ces avis viennent d'al-Dasūqī et figurent en « Complément ». En 14a, point à comparer : la Mudawwana, texte difficile chez al-Ḥaṭṭāb, avis contraire chez al-Dasūqī.
4. **Statuts** : 14b (règle générale) et 15a (règle du matn) en `non_precise` avec alerte ; 15b, l'assise après la quatrième de l'imam « عَلَى الْمَشْهُورِ ». Muʿtamad confirmé pour les 4 fiches.
5. **Langue** : 4 termes ajoutés à glossaire-p3.js v1.23 : مَسْبُوق (masboûq), أُمُّ الْقُرْآن (oummou l-qour'ân), مُسَافِر (mousâfir), صَلَاةُ الْخَوْف (salâtou l-khawf). « قَيْء », « قَلْس » et « قَضَاء » (autre sens) déjà dans glossaire.js.
6. **Compréhension** : règles pratiques autonomes ; le double sens de « qaḍā' » est signalé (alerte et erreurs fréquentes de 15a).

## Audit des n° 885 à 892
Témoins consultés : Minaḥ (21614/203–207), al-Kharashī (91/240–243), al-Zurqānī et al-Bunānī (14297/298–304), Ibn ʿArafa (16968/36–62).

| N° | Fiche | Avant | Résultat |
|---|---|---|---|
| 885 | sal-01-03-06f | Corrigé | Relu ; sans changement |
| 886 | sal-01-03-09c | Corrigé (matn) | **Appuyé** : cinq témoins et le commentaire d'al-Ḥaṭṭāb ; aucun contraire |
| 887 | sal-01-03-09b | Signalé | Aucun témoin ne reprend la phrase ; sans effet, non résolu (simple tanwīn fautif) |
| 888 | sal-01-03-11b | Signalé | **Précisé** : al-Kharashī (91/241) rapporte la riwāya sans négation (« ثُمَّ رَجَعَ بِغَيْرِ تَكْبِيرٍ ») ; alerte complétée |
| 889 | sal-01-03-11a | Signalé | Aucun témoin ne reprend la phrase ; sans effet |
| 890 | sal-01-03-13a | Signalé | Faute évidente (« انْتَفَى » pour « انْتَهَى ») ; sans effet |
| 891 | sal-01-03-13b | Signalé | **Précisé** : Ibn ʿArafa (16968/48) porte « الْمَشْهُورُ » sans lām ; alerte complétée |
| 892 | sal-01-03-14a | Nouveau | Signalé : « أَوْ لَمْ يَرُدُّهُ » pour « وَلَمْ يَرُدَّهُ » ; aucun témoin ne reprend la phrase |

Total : 892. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892 (tous sans effet sur les règles).

## Contrôles techniques
- `node --check` : p9 v9.2, plan.js v1.99, glossaire-p3.js v1.23 : OK.
- `verif.js` : p9 17 fiches (synthèse comprise), A 18 | B 18 | C 18 | D 18, erreurs 0 ; glossaires : doublons 0.
- `quizstat.js` (cours) : A 732 | B 732 | C 732 | D 732 ; première réponse de l'unité D (fin 105 : B) ; aucune position répétée d'une question à l'autre ; dernière réponse : B.
- `controle_site.py` (copie de contrôle) : erreurs JS 0, quiz en échec 0, termes coupés 0.
- plan.js : 194 416 octets (limite 200 Ko) — **à découper avant le faṣl suivant** (≈ 5,5 Ko de marge, soit une ou deux unités).

## Verdict
4 fiches et la synthèse `verifie`. Faṣl sal-01-03 achevé.
