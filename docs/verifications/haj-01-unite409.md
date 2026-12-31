# Vérification — unité 409 : haj-01-16-25, -26, la synthèse haj-01-16-syn, haj-01-17-01 à -06

**Source :** Mawāhib al-Jalīl, t. 3, p. 161–163 (Shamela 569, pages 1270–1272).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 63–64 (Shamela 21604, pages 613–614).
**Témoins :** al-Kharashī et al-ʿAdawī (91/707–708) ; al-Mawwāq (21611/1259–1261) ; ʿUlaysh (21614/843–845) ; at-Tawḍīḥ (14442/1166–1169).

**Fichiers :** `haj-01-p14.js` v1.2 (≈ 138 Ko) ; `glossaire-p4.js` v1.40 (عَطَّار, حَفْنَة). Code, plan et manifeste inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite409\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil. Un exemple corrigé avant livraison (17-04) : de l'essence de rose, que l'on peut toucher sans compensation selon at-Toūnisī (at-Tawḍīḥ, 14442/1165), remplacée par du musc.
2. **17-02** : « non départagé » : le pèlerin paie (al-Kharashī : « هُوَ الرَّاجِحُ ») ou ne doit rien (Ibn Yoūnous, ʿAbd al-Ḥaqq ; al-Dasūqī le trouve bien fondé). Règle et statut : la prudence.
3. **17-04** : « عَلَى الْأَرْجَحِ » : préférence d'Ibn Yoūnous ; condition d'al-Ḥaṭṭāb : avoir touché le parfum.
4. **17-06** : rien si l'on est sûr qu'il n'y a pas de poux ; sinon « non départagé » (deux lectures).
5. **16-25, 16-26, 17-01, 17-02** : sans « ص » : l'alerte le dit.
6. **Non traités par les textes, signalés** : ce qui se fait aujourd'hui sur place (16-26) ; deux pèlerins qui se rasent à la fin du pèlerinage (17-06).
7. **Statuts juridiques** : `mubah` 2, `makruh` 1, `wajib` 3, `haram` 2. Muʿtamad confirmé pour sept (en partie pour 17-06), non départagé pour 17-02.

## Anomalies (3 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2525 | 17-04 | al-Dasūqī 21604/613 « وَأَحْرَى لِتَطْيِيبِهِ » | « وَأُخْرَى » (al-Dardīr, même page). Le sens change |
| 2526 | 17-05 | al-Mawwāq 21611/1261 « أَوْ غِطَاءٌ الْفِدْيَةُ » | « أَوْ غَطَّاهُ » (21611/1260). Le sens change |
| 2527 | 17-06 | ʿUlaysh 21614/845 « مَأْثَمٌ » | « مَا ثَمَّ » (contexte). Le sens change |

Citées aussi : 2465, 2466, 2467.
Dernier n° 2527 (n° 1717 annulé), soit 2 526 anomalies ; prochain n° = 2528. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 252 termes.
- `quizstat.js` (tout le cours) : A 2 658 | B 2 658 | C 2 658 | D 2 658. Unité : 32 questions, 8 par position ; dernière réponse : C.
- Contrôle du site : 2 665 fiches chargées, erreurs 0, anomalies 0 ; rendu de 9 pages (8 fiches et la synthèse) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches et 1 synthèse `verifie`. **La partie haj-01-16 est terminée.**

## Suite
Prochaine unité : 410 = haj-01-17-07 à -14 (un ongle, quelques poils ou poux, les petites bêtes, le henné, le bain chaud, une seule compensation pour tout). Sources : Mawāhib 569/1272 et suivantes ; al-Dardīr / al-Dasūqī 21604/614 et suivantes ; al-Kharashī 91/708 et suivantes ; al-Mawwāq 21611/1261 et suivantes ; ʿUlaysh 21614/845 et suivantes ; at-Tawḍīḥ 14442/1170–1175.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 409)
```
Livre du pèlerinage : [█████████████████░░░] 85 % (257 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -16 ✓ | haj-01-17 : 6 sur 25 | haj-01-18 : plan ✓
Données : plan-p5.js v1.9 | manifeste.js v1.126 | glossaire-p4.js v1.40 | haj-01-p14.js v1.2
Quiz : A 2 658 | B 2 658 | C 2 658 | D 2 658 ; dernière réponse : C
Anomalies : dernier n° 2527 (n° 1717 annulé) ; prochain n° = 2528 ; alertes en attente : 8
Prochaine unité : 410 = haj-01-17-07 à -14
Textes attendus : aucun (lecture sur Shamela)
```
