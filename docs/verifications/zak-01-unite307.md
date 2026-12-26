# Rapport de vérification — unité 307 (2026-12-26) : la zakât ou le bien qui se perd, le retard, le mort

**Unité :** fiches zak-01-07-39, -39b, -40, -40b, -41, -41b, -41c (7 fiches), à la suite dans `zak-01-p11.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 362–364 (Shamela 569, pages 912–914). Segments sans « ص » : 39b, 40b, 41b, 41c.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 502–503 (Shamela 21604, pages 501–502).
**Témoins :** al-Kharashī et al-ʿAdawī (91/579–580) ; al-Mawwāq (21611/955–958) ; ʿUlaysh (21614/620–621).

**Fichiers :**
- `data/lecons/zak/zak-01-p11.js` v1.2 (≈ 124 Ko) ;
- `data/glossaire-p3.js` v2.96 (4 termes : وَكِيل، عُشْر، جَرِين، تَرِكَة) ; ≈ 184 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite307\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 32 fragments arabes cherchés par empreintes dans les pages lues : 31 trouvés ; le dernier (40b, « فَرَّطَ أَمْ لَا ») est collé au mot suivant dans le texte en ligne, vérifié à la lecture. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. 39 : al-Dasūqī rapporte l'exception d'Ibn al-Mawwāz (deux ou trois jours) sans trancher ; 41b : le troisième cas est retenu par al-Dasūqī (« الظَّاهِرُ »).
   - **Mashhūr** : aucun n'est annoncé dans ces passages.
   - **Rājiḥ** : 41b (premier des deux avis, al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun ; dans 39, il résume les deux positions et dit laquelle suit la phrase de Khalīl.
   - **Hukm** : `wajib` 4 (39, 40b, 41, 41c), `mubah` 3 (39b, 40, 41b).
3. **Divergences notables** :
   - 39 : reprendre une zakât donnée en avance (al-Ḥaṭṭāb, d'après al-Jawāhir ; al-Kharashī refuse) ;
   - 39b : Ibn al-Jahm, dix-neuf dinars ;
   - 41b : la raison inconnue.
4. **Calculs** relus : 3 900 / 40 = 97,50 ; 6 000 − 150 = 5 850 ; 20 − 5 = 15 ; 9 000 − 200 = 8 800.
5. **Limite signalée** : 41c : le chapitre du testament n'a pas été lu ; le cas de l'argent, quand le mort n'a rien dit, n'est pas traité.

## Anomalies n° 1801, 1802

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1801 | 39 | Al-Mawwāq (21611/956) : « فَإِنَّهُ يَضُمُّهَا ». | **Corrigé** d'après Mawāhib (569/912) : « يَضْمَنُ », « il en répond ». |
| 1802 | 41b | Al-Dardīr (21604/502) : « بِأَنْ لَمْ يُدْخِلْهُ مُفَرِّطًا لَا مُحَصِّنًا ». | **Corrigé** d'après ʿUlaysh : « وَلَا مُحَصِّنًا ». |

Total : dernier n° 1802 (n° 1717 annulé), soit 1 801 anomalies ; prochain n° = 1803. Non résolus : 54, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p11.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 099 termes.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Un seul renvoi vise une fiche à venir : 43 (dans 21).
- `quizstat.js` (tout le cours) : A 2 089 | B 2 088 | C 2 087 | D 2 087. Unité 307 : 28 questions, 7 par position ; première réponse : A (la dernière de l'unité 306 était B) ; dernière : D ; aucune position répétée. Les 28 réponses désignées ont été relues.
- Contrôle du site : 2 021 fiches chargées, erreurs 0, anomalies 0 ; rendu des 66 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 308 = zak-01-07-42, -43, -43b, -43c (4 fiches), la synthèse `zak-01-07-syn` et l'audit de fin de faṣl. Sources : Mawāhib t. 2, p. 364 (Shamela 569/914) ; al-Dardīr / al-Dasūqī t. 1, p. 503–504 (21604/502–503) ; al-Kharashī 91/580–582 ; al-Mawwāq 21611/958–959 ; ʿUlaysh 21614/621–623. À la suite dans `zak-01-p11.js`.
À retenir : 42 et 43 : les replacer dans leur époque ; 43b : droit ancien ; ne pas reprendre la fatwa sur les impôts (ʿUlaysh 622) hors de son sujet.
Ensuite : 309 = squelette de zak-01-08 (la zakât al-fitr, 19 lemmes).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 307)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 41c ✓ (66 fiches sur 70)
Données : plan-p3.js v1.20 | manifeste.js v1.100 | glossaire-p3.js v2.96 | zak-01-p1 à -p10 figés | zak-01-p11.js v1.2
Quiz : A 2 089 | B 2 088 | C 2 087 | D 2 087 ; dernière réponse : D
Anomalies : dernier n° 1802 (n° 1717 annulé) ; prochain n° = 1803 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 308 = zak-01-07-42 à -43c (4 fiches), synthèse et audit du faṣl
Textes attendus : aucun (lecture sur Shamela)
```
