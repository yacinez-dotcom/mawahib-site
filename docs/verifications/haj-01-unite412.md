# Vérification — unité 412 : haj-01-17-23 à -25, la synthèse haj-01-17-syn, haj-01-18-01 à -05

**Source :** Mawāhib al-Jalīl, t. 3, p. 166–168 (Shamela 569, pages 1275–1277).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 67–68 (Shamela 21604, pages 617–618).
**Témoins :** al-Kharashī et al-ʿAdawī (91/711–713) ; al-Mawwāq (21611/1267–1268) ; ʿUlaysh (21614/851–852) ; at-Tawḍīḥ (14442/1138–1143).

**Fichiers :** `haj-01-p15.js` v1.1 (≈ 96 Ko). Aucun terme nouveau. Code, plan, manifeste et glossaire inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite412\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil ; trois phrases corrigées avant livraison (une phrase sans source sur les couples ; « jusqu'à ce soir-là », qui laissait croire que l'interdit finit à ʿArafa ; « la seule chose qui annule »).
2. **Sujets intimes (18-01 à -05)** : mots simples et pudiques, aucune scène de rapport. 18-02 dit que la personne forcée n'est jamais en faute, et l'alerte invite à se confier.
3. **17-23** : jours de Minā permis (al-Moudawwana, al-Dardīr) ; al-Ḥaṭṭāb relève un écart avec le chapitre du jeûne.
4. **17-25** : condition d'Ashhab, retenue par Khalīl et al-Dardīr ; al-ʿAdawī rappelle qu'al-Moudawwana ne la donne pas.
5. **18-05** : trois avis rapportés de Mālik ; `mashhur` écrit par at-Tawḍīḥ.
6. **17-25** : sans « ص » : l'alerte le dit.
7. **Non précisé par les textes, signalé** : si les trois jours de jeûne se suivent (17-23).
8. **Statuts juridiques** : `haram` 5, `wajib` 2, `mubah` 1. Muʿtamad confirmé pour les huit.

## Anomalies (4 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2539 | 17-24 | al-Mawwāq 21611/1267 « ثُمَّ يَنْحَرُهُ… إلَّا بِمِنًى » | « ثُمَّ لَا يَنْحَرُهُ » (sens d'al-Dardīr). Le sens s'inverse |
| 2540 | 18-03 | al-Mawwāq 21611/1268 « إنْ أَرَادَ… النَّظَرَ » | « أَدَامَ » (14442/1142). Le sens change |
| 2541 | 18-04 | al-ʿAdawī 91/713 « وَطَوَافُ الْإِفَاضَةِ وَاجِبٌ » | « وَطَوَافُ الْقُدُومِ » (569/1276). Le sens change |
| 2542 | 18-05 | at-Tawḍīḥ 14442/1138 « قَبْلَهَا » | « قَبْلَهُمَا » (14442/1139). Le sens change |

Citées aussi : 2475 à 2479.
Dernier n° 2542 (n° 1717 annulé), soit 2 541 anomalies ; prochain n° = 2543. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.
À numéroter en unité 413 (fiche 18-07) : al-Dardīr 21604/618 « وَلَوْ بِشَرْطٍ » pour « وَلَوْ بِشَوْطٍ » (91/713).

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 253 termes.
- `quizstat.js` (tout le cours) : A 2 678 | B 2 678 | C 2 678 | D 2 678. Unité : 32 questions, 8 par position ; dernière réponse : C.
- Contrôle du site : 2 689 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (8 fiches et la synthèse) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches et 1 synthèse `verifie`. **La partie haj-01-17 est terminée.**

## Suite
Prochaine unité : 413 = haj-01-18-06 à -13 (ce qui coûte une bête, la ʿoumra, terminer, refaire). Sources : Mawāhib 569/1276–1277 ; al-Dardīr / al-Dasūqī 21604/618–619 ; al-Kharashī 91/713–714 ; al-Mawwāq 21611/1269 et suivantes ; ʿUlaysh 21614/853–854 ; at-Tawḍīḥ 14442/1140–1148.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 412)
```
Livre du pèlerinage : [█████████████████░░░] 87 % (262 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -17 ✓ | haj-01-18 : 5 sur 27
Données : plan-p5.js v1.9 | manifeste.js v1.127 | glossaire-p4.js v1.41 | haj-01-p15.js v1.1
Quiz : A 2 678 | B 2 678 | C 2 678 | D 2 678 ; dernière réponse : C
Anomalies : dernier n° 2542 (n° 1717 annulé) ; prochain n° = 2543 ; alertes en attente : 8
Prochaine unité : 413 = haj-01-18-06 à -13
Textes attendus : aucun (lecture sur Shamela)
```
