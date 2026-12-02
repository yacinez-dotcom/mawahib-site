# Rapport de vérification — Ṣalāt, unité 90 refaite : synthèse du faṣl sal-01-01

Date : 2026-12-01. Fichier : `data/lecons/sal/sal-01-p4.js` v4.3r (≈ 131 Ko). La synthèse est ajoutée après la marque `/* FIN-UNITE-89 */`, suivie de `/* FIN-UNITE-90 */`.

La v4.3 d'origine est perdue ; la v4.2 (unités 87 à 89) avait été récupérée. La synthèse a été réécrite d'après le rapport d'origine (`sal-01-unite90.md`) : mêmes huit sujets, mêmes fiches de référence, mêmes positions de réponse, mêmes corrections de la question 7.

Aucun autre fichier ne change :
- `plan.js` v1.91 porte déjà la mention « faṣl achevé » (v1.83) ; une synthèse n'a pas d'entrée au plan ;
- glossaires et manifeste inchangés (aucun terme, aucune partie nouvelle).

## Unité

Fiche `sal-01-01-syn`, `type: "synthese"` : `id, type, kitab, bab, fasl, titre, quiz`, puis `alertes` et `verification` (champs facultatifs reconnus par B3, contrat §5). Le tableau récapitulatif des 51 fiches n'est pas saisi : B3 le construit à l'affichage.

8 questions, dont 3 mises en situation :

| Q | Sujet | Fiches |
|---|---|---|
| 1 | Début du temps choisi du ʿishāʾ | 05a |
| 2 | Prier seul au début du temps plutôt qu'en groupe à la fin (mise en situation, ṣubḥ) | 08, 09 |
| 3 | Prier en doutant de l'entrée du temps (mise en situation) | 12 |
| 4 | Le ʿaṣr après le jaunissement, sans excuse : à temps, mais péché | 02, 13, 16 |
| 5 | Les excuses qui font tomber la prière ; le sommeil et l'oubli, non | 20 |
| 6 | Surérogatoire commencée après le ʿaṣr (mise en situation) | 23a, 24 |
| 7 | Lieux de prière : vaches et moutons, maʿṭin des chameaux | 25, 28, 28b |
| 8 | Délaisser la prière par paresse ; nier son obligation | 29a, 29b, 29c |

## Vérification (étape 6)

1. **Traçabilité.** La synthèse ne cite aucun fragment arabe. Chaque bonne réponse et chaque explication ont été comparées à la `regle_pratique` des fiches qu'elles citent. Toutes les fiches du faṣl sont désormais disponibles (sal-01-p1 v1.1r, sal-01-p2 v2.1r, sal-01-p3 v3.3, sal-01-p4 v4.2). Les réponses sont toutes conformes.

   L'alerte d'origine (« Q1 à Q4 à rapprocher des fiches 02, 05a, 08, 09, 12 et 13 ») est levée : ces fiches étaient absentes à l'unité 90 d'origine, elles sont présentes et concordent.

2. **Attributions.** Une seule : en Q7, « selon al-Ḥaṭṭāb, l'endroit où les chameaux passent la nuit n'est pas un maʿṭin », comme dans la règle pratique de 28.

3. **Statuts.** Aucun statut d'avis dans la synthèse. Q8 présente la peine comme dans 29a : un acte de l'autorité après sommation, une peine légale (ḥadd), non une sanction de mécréance.

4. **Croisement.** Sans objet : aucune règle nouvelle. Les points à comparer des fiches (03, 09, 13, 15, 29c) ne servent pas de réponses. En Q2, la mise en situation porte sur le ṣubḥ : l'objection d'Ibn Marzūq (fiche 09) ne change donc pas la réponse.

5. **Langue.** Transcriptions reprises des fiches et du glossaire (maʿṭin, ḥadd).

6. **Compréhension.** Chaque question se lit sans la fiche ; chaque explication renvoie aux fiches qui la fondent.

Relecture contradictoire des distracteurs :
- Q3 : « Elle vaut si le doute est venu pendant la prière » est faux selon al-Dasūqī (fiche 12) : réponse unique.
- Q5 : « le sommeil et l'oubli seulement » contredit la fiche 20 : réponse unique.
- Q7 : comme à l'origine, le cimetière et le milieu d'un chemin sont écartés (la liste d'adh-Dhakhīra, fiche 27b, les donne parmi les lieux déconseillés). Le dernier choix dit « là où les chameaux passent seulement la nuit », pour ne pas se lire comme un avis d'al-Ḥaṭṭāb en faveur de la karâha.

La synthèse est marquée `verifie`.

## Quiz

8 questions. Positions : D-A-B-C-A-D-C-B, soit A 2 | B 2 | C 2 | D 2, comme à l'origine.

- La première réponse est D, après la dernière de sal-01-01-29c (C). La dernière est B ; la première de sal-01-02-01 (sal-01-p5) est C.
- Aucune position n'est répétée deux fois de suite.
- Relu avec `quizdump.js` : chaque `bonne` désigne le bon choix.

## Contrôles techniques

- `node --check data/lecons/sal/sal-01-p4.js` : sans erreur.
- `verif.js` (glossaire-p3.js, sal-01-p3.js, sal-01-p4.js) : 27 fiches et la synthèse, 0 erreur ; A 29 | B 29 | C 29 | D 29, comme à l'origine.
- `quizstat.js` sur tous les fichiers, désormais complets : A 689 | B 689 | C 689 | D 689. C'est exactement le total calculé du rapport de l'unité 98 (« 682 + 7 »).
- Correction : les rapports des unités 81, 82 et 83 refaites donnaient un total du « cours complet » de 720 par lettre. Ce chiffre était faux ; le bon total est 689, confirmé par le comptage sur les fichiers complets. Les rapports 82 et 83 refaits sont corrigés ; celui de l'unité 81 refaite garde l'erreur (à corriger lors de la fusion des documents).
- `controle_site.py` sur une copie complète du site, lancé cette fois (il ne l'avait pas été à l'origine) :
  - 675 fiches, 14 synthèses et 1 288 termes chargés ; 0 erreur du socle, 0 anomalie ;
  - synthèse affichée : tableau récapitulatif de 51 lignes, 8 questions, lien en fin de faṣl dans le plan ; aucun terme coupé, aucun quiz en échec, aucune erreur JS ;
  - fiches sal-01-01-20 à -29c : aucun terme coupé, aucun quiz en échec.

## Anomalies

Aucune anomalie nouvelle. Pas d'audit dû : l'audit de fin de faṣl de l'unité 90 d'origine reste valable (n° 744 à 833 audités ; non résolus sans effet sur les règles, dont 813 et 829).

## Ligne de journal (à reporter dans `docs/changelog-2.md`)

2026-12-01 — Unité 90 refaite : synthèse du faṣl sal-01-01 (`sal-01-01-syn`, 8 questions, dont 3 mises en situation), à la suite dans `data/lecons/sal/sal-01-p4.js` v4.3r ; réponses contrôlées sur les 51 fiches du faṣl ; contrôle de rendu complet du site fait. Fin de la reprise des unités perdues : tous les fichiers de leçons sont complets.

## État (fin de l'unité 90 refaite)

```
ÉTAT DU PROJET — 2026-12-01 (unité 90 refaite ; reprise des unités perdues terminée)
Site : B0–B8 ✓ (déploiement reporté) ; contrat v1.15
Cours : Module 0 ✓ | tah-01 achevé et vérifié | sal-01-01 achevé (51 fiches et synthèse)
        | sal-01-02 rédigé jusqu'à l'unité 98
Données : plan.js v1.91 | sal-01-p1.js v1.1r | sal-01-p2.js v2.1r | sal-01-p3.js v3.3 | sal-01-p4.js v4.3r
          | sal-01-p5.js v5.4 | sal-01-p6.js v6.3 | sal-01-p7.js v7.0 | glossaire-p2.js v1.84 | glossaire-p3.js v1.15
          | manifeste.js v1.43 — site complet : 675 fiches, 14 synthèses, 1 288 termes
Quiz : A 689 | B 689 | C 689 | D 689 (cours complet, compté sur les fichiers)
Prochaine unité : 99 = suite du faṣl sal-01-02 (l'adhān), après sal-01-02-34 (voir l'état de fin d'unité 98
        dans docs/verifications/sal-01-unite98.md) ; avant cela, conseillé : mettre le dépôt GitHub à jour
        avec les livrables 72 à 90 refaits, puis reporter journaux et anomalies (changelog-2, anomalies-textes-2, reprise)
Textes attendus : aucun (sources lues sur Shamela par Claude)
```
