# Rapport de vérification — unité 328 (2026-12-27) : céder ou non à autrui ; quand on expie

**Unité :** fiches saw-01-04-06, -06b, -07, -08, -09, -10, -11 (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 430–434 (Shamela 569, pages 980–984).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 527–528 (Shamela 21604, pages 526–527).
**Témoins :** al-Kharashī et al-ʿAdawī (91/605–607) ; al-Mawwāq (21611/1015 et 1018–1020) ; ʿUlaysh (21614/657–659).

**Fichiers :**
- `data/lecons/saw/saw-01-p4.js` v1.1 (≈ 71 Ko) ;
- `data/glossaire-p3.js` v2.113 (3 termes : اِنْتِهَاك, تَأْوِيلٌ قَرِيب, جَهْل) ; ≈ 193 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite328\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 32 fragments arabes cherchés dans le texte des pages lues : tous trouvés. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 06, le hadith sur l'invité rendu plus exactement ; 09, l'avis d'Abū l-Ḥasan al-Maqdisī complété (« ne doit rien »).
3. **Statuts** : mashhūr : 09 (ash-Shāmil). Muʿtamad confirmé pour les sept. Tarjīḥ d'al-Ḥaṭṭāb : 06b, 08. `wajib` 4, `mubah` 1, `haram` 2.
4. **Divergences** : 06b (parents, et reste de la journée), 07, 09, 10, 11 (l'intention conditionnelle). En 06b, le désaccord sur le rattrapage (ʿIyāḍ, Ibn Ghāzī) est dans les avis.
5. **Choix de rédaction** : 06, la fiche ne dit pas si le serment entraîne un divorce, car ces passages n'en traitent pas. 10, mots simples et pudiques ; les cas particuliers énumérés par les textes ne sont pas repris. Non repris non plus : les peines (al-Mawwāq, 21611/1020) et l'apostasie pendant le jeûne (Mawāhib, p. 434).
6. **À traiter plus loin** : 07 annonce les excuses « proches » et « éloignées » dans la partie suivante (saw-01-05) ; 09 renvoie à la description de l'expiation (saw-01-04-13 et suivantes).

## Anomalies (2 nouvelles)
- 1880 (06b) : Mawāhib 569/981 « رِقُّهُ عِلَّةً لِإِدَامَةِ صَوْمِهِ » ; lire sans doute « رِقَّةً عَلَيْهِ », d'après al-Mawwāq (21611/1018). Résolue.
- 1881 (06b) : al-Dardīr 21604/526 « الْوَلَدُ وَالشَّيْخُ » ; lire « الْوَالِدُ », d'après ʿUlaysh (21614/658). Résolue.

Citées aussi : 1836 (06), 1837 (11). Dernier n° 1881 (n° 1717 annulé), soit 1 880 anomalies ; prochain n° = 1882. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p4.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 142 termes. Titres et termes identiques au plan et au glossaire (0 écart).
- `quizstat.js` (tout le cours) : A 2 210 | B 2 209 | C 2 206 | D 2 203. Unité 328 : 21 questions ; dernière réponse : C ; aucune position répétée. Les 21 réponses désignées ont été relues.
- Contrôle du site : 2 141 fiches chargées, erreurs 0, anomalies 0 ; rendu des 14 pages de saw-01-04 : termes coupés 0, quiz en échec 0, erreurs JS 0 ; fiche 11 regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 329 = saw-01-04-12, -12b, -12c, -12d, -13, -14, -15 (et 15b si la place le permet). Sources : Mawāhib t. 2, p. 434–435 (569/984–985) ; al-Dardīr / al-Dasūqī t. 1, p. 528–530 (21604/527–529) ; al-Kharashī 91/607 ; al-Mawwāq 21611/1020 ; ʿUlaysh 21614/658–659.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 328)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -03 ✓ | saw-01-04 : 01 à 11 ✓ (14 fiches sur 27 ; 90 sur 159 pour le bāb) | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.106 | glossaire-p3.js v2.113 | saw-01-p1.js v1.4, p2 v1.3 et p3 v1.3 figés | saw-01-p4.js v1.1
Quiz : A 2 210 | B 2 209 | C 2 206 | D 2 203 ; dernière réponse : C
Anomalies : dernier n° 1881 (n° 1717 annulé) ; prochain n° = 1882 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 329 = saw-01-04-12 et suivantes, Mawāhib t. 2, p. 434–435
Textes attendus : aucun (lecture sur Shamela)
```
