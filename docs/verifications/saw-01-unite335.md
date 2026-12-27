# Rapport de vérification — unité 335 (2026-12-27) : rompre en voyage ; la maladie, la grossesse, l'allaitement

**Unité :** fiches saw-01-06-06, -06b, -07, -08, -08b, -08c, -08d (7 fiches).
**Source :** Mawāhib al-Jalīl, t. 2, p. 445–448 (Shamela 569, pages 995–998).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 534–536 (Shamela 21604, pages 533–535).
**Témoins :** al-Kharashī et al-ʿAdawī (91/614–615) ; al-Mawwāq (21611/1037–1041) ; ʿUlaysh (21614/671–673).

**Fichiers :**
- `data/lecons/saw/saw-01-p6.js` v1.1 (≈ 78 Ko) ;
- `data/glossaire-p3.js` v2.118 (1 terme : مُرْضِع) ; ≈ 194 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite335\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : 35 fragments arabes, tous retrouvés dans les pages lues. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 07, la position d'Ashhab limitée à celui qui s'est cru autorisé à rompre ; 08, un lien entre Mālik et Rabīʿa que le passage ne donne pas, retiré ; 08b, l'exemple changé, car on ne fait pas boire une personne confuse ; 06b, l'avion remplacé par le train.
3. **Segments sans « ص »** : 06b, 08b, 08c, 08d ; les fiches le disent en alerte.
4. **Statuts** : mashhūr : 06b, 08, 08c. Rājiḥ : 08d (al-Dardīr). Muʿtamad confirmé pour les sept. `wajib` 5 (06, 06b, 07, 08b, 08d), `mubah` 2 (08, 08c).
5. **Tarjīḥ d'al-Ḥaṭṭāb** : 06b, celui qui mange chez lui avant de partir expie.
6. **Divergences** : 06, 06b (celui qui a mangé avant de partir), 08 (celui qui est en bonne santé), 08c (la fatigue seule), 08d.
7. **Silences des textes, signalés en alerte** : le biberon et le lait en poudre (08c). 08, 08b et 08c renvoient à un médecin, à une sage-femme ou aux secours.

## Anomalies (4 nouvelles)
- 1893 (06b) : Mawāhib 569/997 « الْمَشْهُورُ أَنَّهُ يَجُوزُ لَهُ الْفِطْرُ » ; lire « لَا يَجُوزُ », d'après la p. 445 (569/995) et la suite de la phrase. Résolue.
- 1894 (06b) : Mawāhib 569/995 « إنْ تَأَوَّلَ », phrase coupée ; la suite se lit à la p. 447 (569/997). Résolue.
- 1895 (08) : al-Dasūqī 21604/534 « الْقَصْرُ بِسَبَبِ مَرَضٍ » ; lire « الْفِطْرُ ». Résolue.
- 1896 (08c) : al-Dasūqī 21604/535, « يُمْكِنْهَا الْإِرْضَاعُ » nié, deux fois, dans la citation d'Ibn Rushd ; on attendrait l'engagement d'une nourrice ; absent chez ʿUlaysh. **Non résolue.**

Citées aussi : 1843 (08), 1844 (08d). Dernier n° 1896 (n° 1717 annulé), soit 1 895 anomalies ; prochain n° = 1897. Non résolus : 57, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p6.js, glossaire-p3.js, manifeste.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 149 termes.
- `quizstat.js` (tout le cours) : A 2 251 | B 2 249 | C 2 248 | D 2 244. Unité 335 : 24 questions ; dernière réponse : A. Les 24 réponses désignées ont été relues ; aucune position répétée deux fois de suite.
- Contrôle du site : 2 187 fiches chargées, erreurs 0, anomalies 0 ; rendu des 14 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; saw-01-06-06b regardée à l'écran.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 336 = saw-01-06-09 à -12d (9 fiches ; à couper en deux si le texte est long). Sources : Mawāhib t. 2, p. 448–450 (569/998–1000) ; al-Dardīr / al-Dasūqī t. 1, p. 536–538 (21604/535–537) ; al-Kharashī à partir de 91/615 ; al-Mawwāq à partir de 21611/1041 ; ʿUlaysh à partir de 21614/673.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-27 (fin de l'unité 335)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 à -05 ✓ | saw-01-06 : 01 à 08d ✓ (14 fiches sur 23) | bāb saw-01 : 136 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.108 | glossaire-p3.js v2.118 | saw-01-p1 à p5 figés | saw-01-p6.js v1.1
Quiz : A 2 251 | B 2 249 | C 2 248 | D 2 244 ; dernière réponse : A
Anomalies : dernier n° 1896 (n° 1717 annulé) ; prochain n° = 1897 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 336 = saw-01-06-09 et suivantes, Mawāhib t. 2, p. 448–450
Textes attendus : aucun (lecture sur Shamela)
```
