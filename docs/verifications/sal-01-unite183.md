# Rapport de vérification — unité 183 (2026-12-18) : fin du faṣl sal-01-14 (remplacement de l'imām) et synthèse

**Unité :** fiches sal-01-14-04d, -04e, -04f, -05 et synthèse sal-01-14-syn, dans une nouvelle partie `sal-01-p37.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 138–139 (Shamela 569, pages 688–689) : lemme 05 ; segments 04d, 04e et 04f absents du « ص ».
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 355–358 (Shamela 21604, pages 354–357).
**Témoins :** al-Kharashī et al-ʿAdawī (91/408–410) ; al-Mawwāq (21611/641–643).
**Fichiers :**
- `data/lecons/sal/sal-01-p37.js` v37.0 (nouvelle partie, ≈ 36 Ko) ;
- `data/manifeste.js` v1.73 (ajout de p37 ; p36 figé à ≈ 183 Ko) ;
- `data/glossaire-p3.js` v1.97, avec 1 terme : تَمَحُّضُ الزِّيَادَةِ ;
- inchangés : plan-p2.js v1.17, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite183\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 7 alertes en attente (seuil : plus de 8). Une anomalie nouvelle (n° 1214, ci-dessous), précisée.

## Contrôles
1. **Traçabilité** : 61 fragments arabes, tous trouvés dans les pages lues :
   - Mawāhib : 569/685–689 ;
   - sharḥ et ḥāshiya : 21604/348–357 ;
   - al-Kharashī et al-ʿAdawī : 91/403–410 ;
   - al-Mawwāq : 21611/636–643 ;
   - Mukhtaṣar seul : 11355/54–55.

   Corrections faites avant livraison :
   - 04d, 04e, 04f : citations du matn d'al-Dardīr débarrassées de ses parenthèses.
   - 05 : deux citations d'al-Dardīr s'arrêtaient sur un mot collé au titre du faṣl suivant (« نَائِبُهُفَصْلٌ ») ou à la phrase suivante (« مُمْكِنٌ.وَكَذَا ») ; elles sont raccourcies ou remplacées.
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 04d : mashhūr (al-Dasūqī, al-Kharashī ; Ibn Bashīr pour le remplaçant seul retardataire) ; le choix laissé au retardataire est d'al-Lakhmī ; Mālik (al-ʿUtbiyya) et Ibn Rushd, par al-Mawwāq.
   - 04e : le texte de Khalīl est l'avis d'Ibn Kināna (al-Dasūqī, d'après Bn) ; l'avis retenu est celui d'Ashhab, d'Ibn al-Qāsim (avis auquel il est revenu), de Saḥnūn, de ʿAbd al-Malik et des Égyptiens (al-Mawwāq).
   - 04f : Ibn al-Qāsim (« فَلَا بَأْسَ ») ; Ibn Rushd ; Saḥnūn et Ibn Kināna (avis contraire).
   - 05 : Ibn al-Qāsim, Samāʿ Aṣbagh (texte de Khalīl) et Samāʿ Mūsā (après sa propre prière), avec Saḥnūn, d'après Ibn Rushd (al-Mawwāq) ; al-Nawādir, par al-Ḥaṭṭāb.
3. **Statuts** :
   - **mashhūr** : 04d (deux avis) ; 04f (Ibn Rushd : la parole pour corriger la prière n'annule pas).
   - **qawl** : 04d (al-Lakhmī, « وَقِيلَ ») ; 04e (Ibn Kināna) ; 04f (Saḥnūn, Ibn Kināna) ; 05 (prosternation après sa propre prière).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour les 4 fiches. En 04e, le muʿtamad contredit le texte de Khalīl (« وَهَذَا ضَعِيفٌ وَالْمُعْتَمَدُ… ») : la règle pratique suit le muʿtamad, avec une alerte.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun dans ces segments ; en 05, une remarque critique (« وَانْظُرْ قَوْلَ ابْنِ الْقَاسِمِ هَذَا ») est rangée dans les tanbīhāt.
   - **Hukm** : `wajib`, nature `autre` (04d, 04e, 05) ; `mubah`, nature `autre` (04f). Alerte « Qualification » dans les quatre fiches.
4. **Divergences notables** (mentions de « بْن », « عبق », « خِلَافًا لِـ » et « وَقِيلَ » des pages 354–357 relevées) :
   - 04d : al-Lakhmī laisse le choix au retardataire ; les autres retiennent l'attente.
   - 04e : le texte de Khalīl (Ibn Kināna) contre l'avis retenu (attente commune).
   - 04f : l'ordre signe / tasbīḥ (al-Dasūqī, avec al-ʿAdawī et Bn ; ʿAbq).
   - 05 : le moment de la prosternation ; le remplaçant qui n'a pas eu une rakʿa.
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan v1.17 (4 sur 4).
   - Termes : 1 nouveau. Repris du glossaire tels quels : مَسْبُوق, سَلَام, خَلِيفَة, مُسَافِر, بِنَاء, إِشَارَة, تَسْبِيح, مُسْتَخْلَف, سُجُودُ السَّهْوِ, قَبْلِيّ, بَعْدِيّ.
   - Le terme مُقِيم du glossaire (celui qui fait l'iqāma) n'est pas repris en 04e, où il veut dire « résident » ; il est rendu en français.
6. **Compréhension** : la règle pratique de chaque fiche se comprend seule.

## Synthèse sal-01-14-syn
8 questions, dont 2 mises en situation. Elles renvoient aux fiches 01, 01d, 01i, 02b, 03, 04b, 04d et 05. Le tableau récapitulatif est construit par B3 à partir des 23 fiches du faṣl.

## Anomalie n° 1214

| N° | Fiches | Constat | Résultat |
|---|---|---|---|
| 1214 | 04e, 05 | Al-Mawwāq lit « لَا الْمُقِيمُ » (nominatif ; al-Dardīr et al-Kharashī : génitif, et al-Dasūqī juge le nominatif « الْأَحْسَنَ ») et « لِمَسْبُوقٍ » (les autres : « لِلْمَسْبُوقِ »). | **Précisé** : le plan garde la leçon d'al-Dardīr ; alertes dans les deux fiches. |

Total : 1 214 ; prochain n° = 1215. Non résolus : 49, dont 7 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1194, 1205.

## Contrôles techniques
- `node --check` : sal-01-p37.js v37.0, manifeste.js v1.73, glossaire-p3.js v1.97 : OK.
- `verif.js` (glossaires et p37) : 5 fiches, A 6 | B 6 | C 6 | D 6, 1 697 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 292 | B 1 292 | C 1 292 | D 1 292.
  - Unité 183 (24 questions, synthèse comprise) : 6 par position ; première réponse : B (la dernière de l'unité 182 était A).
  - Aucune position répétée, jonctions comprises ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- Les 24 questions relues avec le choix désigné.
- Faṣl sal-01-14 complet : 23 segments du plan, 23 fiches ; titres, titres arabes et matn identiques au plan ; 0 écart sur les 79 termes.
- `controle_site.py` :
  - données de tout le site : 1 252 fiches de règles (plus les synthèses), 1 697 termes, erreurs 0, anomalies 0 ;
  - rendu des 24 fiches du faṣl sal-01-14 (synthèse comprise) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
4 fiches et la synthèse `verifie`. **Faṣl sal-01-14 terminé.**

## Suite
Prochaine unité : 184 = squelette du faṣl sal-01-15 (« فَصْلٌ سُنَّ لِمُسَافِرٍ غَيْرِ عَاصٍ بِهِ وَلَاهٍ … », la prière du voyageur). Sources : Mawāhib t. 2, à partir de la p. 139 (Shamela 569/689) ; al-Dardīr t. 1, à partir de la p. 358 (Shamela 21604/357) ; Mukhtaṣar seul (11355/55 et suivantes).

## ÉTAT DU PROJET — 2026-12-18 (fin de l'unité 183)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -14 ✓ (sal-01-14 : 23 fiches + synthèse)
Données : plan-p2.js v1.17 | manifeste.js v1.73 | glossaire-p3.js v1.97 | sal-01-p37.js v37.0 (≈ 36 Ko)
Quiz : A 1 292 | B 1 292 | C 1 292 | D 1 292 ; dernière réponse : B
Anomalies : 1 214 ; prochain n° = 1215 ; alertes en attente : 7 (1132, 1146, 1182, 1184, 1193, 1194, 1205)
Prochaine unité : 184 = SQUELETTE du faṣl sal-01-15 (prière du voyageur), Mawāhib t. 2 dès p. 139 ; al-Dardīr t. 1 dès p. 358
Textes attendus : aucun (lecture sur Shamela)
```
