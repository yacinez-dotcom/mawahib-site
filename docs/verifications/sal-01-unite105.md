# Rapport de vérification — unité 105 (2026-12-02)

**Unité :** sal-01-03-10, -11a, -11b, -12, -13a, -13b (6 fiches)
**Source :** Mawāhib al-Jalīl, t. 1, p. 491–495 (Shamela 569, pages 490–494).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 207–208 (Shamela 21604, pages 206–207).
**Fichier :** `data/lecons/sal/sal-01-p9.js` v9.1 (≈ 116 Ko).

## Découpage
- 10 : prière du vendredi sans rakʿa complète → ẓuhr avec nouvelle takbīr (4 avis).
- 11a : saignement après le salut de l'imam → saluer et partir ; 11b : avant le salut → sortir, revenir ou terminer, refaire le tashahhud ; imam ou celui qui prie seul.
- 12 : pas de reprise pour une autre cause ; second saignement.
- 13a : sortir pour un saignement imaginaire → recommencer ; 13b : s'il était imam, prière de ceux qui le suivent (3 avis).

## Contrôles
1. **Traçabilité** : 130 fragments arabes cités ; tous retrouvés dans 569/489–494, 21604/206–207 et 11355/30. Contrôle par source : les 35 fragments absents de Mawāhib sont tous attribués dans les fiches à al-Dardīr ou à al-Dasūqī. Un fragment (« هَذَا هُوَ الْمَذْهَبُ », mot « وَهَذَا » coupé) corrigé.
2. **Matn** : les quatre segments concordent avec le Mukhtaṣar seul (11355/30).
3. **Attributions** — points à comparer : 10 (reprise sur la takbīr : Saḥnūn chez al-Ḥaṭṭāb, Ibn al-Qāsim chez al-Dasūqī) ; 12 (second saignement : réserve d'al-Ḥaṭṭāb, affirmation d'al-Dardīr) ; 13a (reprise : Ibn ʿAbd al-Ḥakam chez al-Ḥaṭṭāb, Saḥnūn chez al-Dasūqī).
4. **Statuts** : 12 — « هَذَا هُوَ الْمَذْهَبُ » laissé en `non_precise` (alerte) ; 13a — « الشَّاذُّ » → `shadh` ; 13b — préférence d'al-Ḥaṭṭāb « أَرْجَحُ » → `rajih`, al-Dasūqī « عَلَى الرَّاجِحِ » (alerte : pas « مُعْتَمَد »). Muʿtamad confirmé pour les 6 fiches.
5. **Langue** : 4 termes ajoutés à glossaire-p3.js v1.22 : ظُهْر (zouhr), سَلَام (salâm), تَشَهُّد (tachahhoud), مَزْحُوم (mazhoûm).
6. **Compréhension** : règles pratiques autonomes ; renvois vers 08b et 09b.

## Anomalies (toutes signalées, sans effet)
- n° 888 : 569/491, quatrième remarque, négation « لَا يَرْجِعُ بِغَيْرِ تَكْبِيرٍ » contraire au contexte (avec « تَشْهَدْهُ », même page).
- n° 889 : 569/490, « إلَّا أَنَّ » pour « لِأَنَّ ».
- n° 890 : 569/494, « انْتَفَى » pour « انْتَهَى ».
- n° 891 : 569/493, « لَلْمَشْهُورُ » pour « لِلْمَشْهُورِ ».
- Total : 891. Non résolus : 813, 829, 853, 854, 870, 877, 882. Alertes depuis le dernier audit : n° 886 à 891 (6) — audit prévu à la fin du faṣl sal-01-03 (unité 106).

## Contrôles techniques
- `node --check` : p9 v9.1, plan.js v1.98, glossaire-p3.js v1.22 : OK.
- `verif.js` : p9 12 fiches, A 12 | B 12 | C 12 | D 12, erreurs 0 ; glossaires : doublons 0.
- `quizstat.js` (cours) : A 726 | B 726 | C 726 | D 726 ; première réponse de l'unité B (fin 104 : C) ; aucune position répétée d'une question à l'autre ; dernière réponse : B.
- `controle_site.py` (copie de contrôle) : erreurs JS 0, quiz en échec 0, termes coupés 0.
- plan.js : 193 533 octets (limite 200 Ko).

## Verdict
6 fiches `verifie`.
