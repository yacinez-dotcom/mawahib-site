# Rapport de vérification — unité 171 (2026-12-15) : places, tenue de l'imam, second groupe, insectes dans la mosquée

**Unité :** fiches sal-01-13-12, -13, -14, -15, -15b, -16, -16b, -16c, à la suite dans `sal-01-p33.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 107–113 (Shamela 569, pages 657–663).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 331–333 (Shamela 21604, pages 330–332).
**Témoins :** al-Kharashī et al-ʿAdawī (91/383–385) ; al-Mawwāq (21611/602–606).
**Fichiers :**
- `data/lecons/sal/sal-01-p33.js` v33.1 (≈ 111 Ko) ;
- `data/glossaire-p3.js` v1.85, avec 3 termes : تَغْيِيرُ الْهَيْئَةِ, صَحْن, تَعْفِيش ;
- inchangés : manifeste.js v1.69, plan-p2.js v1.15, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite171\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8). Aucune nouvelle anomalie textuelle.

## Contrôles
1. **Traçabilité** : 181 fragments arabes cherchés, 181 trouvés dans les pages lues :
   - Mawāhib : 569/657–663 ;
   - sharḥ et ḥāshiya : 21604/330–332 ;
   - al-Kharashī et al-ʿAdawī : 91/383–385 ;
   - al-Mawwāq : 21611/602–606.

   Correction faite avant livraison : à la fiche 16b, la citation d'al-Dasūqī commence par « وَرَمْيُ », comme dans l'imprimé (le contrôle par mots entiers ne trouvait pas « رَمْيُ » seul).
2. **Attributions** : chaque citation a été cherchée dans les quatre textes. Points particuliers :
   - 13 : al-Ḥaṭṭāb ne cite qu'un passage sur le turban, sans nommer l'auteur (« قَالَ فِي أَوَّل رَسْمٍ مِنْ كِتَابِ الْجَامِعِ ») : « avis rapporté sans attribution » ; la règle du ridāʾ vient de la Mudawwana (par al-Mawwāq), d'al-Dardīr et d'al-Dasūqī.
   - 14 : « وَالْمَشْهُورُ الْجَوَازُ بِلَا كَرَاهَةٍ » (les miḥrāb) est dans la citation d'al-Zarkashī : non noté comme mashhūr malikite.
   - 16 : la mention de Jérusalem est de Mālik selon al-Ḥaṭṭāb, d'Ibn al-Qāsim selon al-Mawwāq (point à comparer).
   - 16b : la phrase sur la réprobation plus forte pour le pou suit le nom d'Ibn Nājī chez al-Kharashī (alerte non bloquante).
3. **Statuts** :
   - **mashhūr** : 14 (al-Shabībī, par al-Ḥaṭṭāb : « عَلَى الْمَشْهُورِ خِلَافًا لِبَعْضِهِمْ »).
   - **qawl** : 16c (« وَقِيلَ يَحْرُمُ طَرْحُهَا حَيَّةً بِمَسْجِدٍ وَغَيْرِهِ », al-Dardīr).
   - **Muʿtamad** : confirmé par al-Dardīr ou al-Dasūqī pour 7 fiches. **16c non tranché** : al-Dardīr rapporte la permission de la Mudawwana, l'objection et l'avis de l'interdiction ; al-Dasūqī donne les deux avis sans choisir (alerte non bloquante ; `hukm` « mubah » d'après la lettre du matn).
   - **Tarjīḥ d'al-Ḥaṭṭāb** :
     - 14 : Khalīl vise aussi le fait de rester assis à sa place sans prier ;
     - 15 : il approuve ceux qui interdisent les imams successifs de la Mosquée sacrée ; au maghrib simultané, « فَلَا يَشُكُّ عَاقِلٌ فِي حُرْمَتِهِ ».
   - **Hukm** : `makruh` (12, 13, 14, 15, 16b) ; `mubah` (15b, 16c) ; `mandub` (16).
4. **Divergences notables** (toutes les mentions de « ح » et de « خِلَافًا لِـ » des pages 330–332 relevées) :
   - 14 : le suiveur qui prie une surérogatoire à sa place (al-Dasūqī : « كَذَا فِي ح … لَكِنَّهُ خِلَافُ قَوْلِ الْمُدَوَّنَةِ ») ; la place de l'imam dans le miḥrāb (« اُنْظُرْ ح »).
   - 15 : réprobation ou interdiction ; les imams successifs (al-Dardīr : réprobation / al-Ḥaṭṭāb : interdiction) ; le mérite du groupe (« خِلَافًا لِمَا فِي عبق »).
   - 16 : « إنْ دَخَلُوهَا » (al-Dasūqī ; al-Kharashī et al-ʿAdawī).
   - 16b : tuer un pou en prière (al-Kharashī / al-Dasūqī d'après Bannānī).
   - 16c : jeter le pou dehors (permis / interdit) et dans la mosquée (réprouvé / interdit).
5. **Langue** :
   - Titres, titres arabes et matn identiques au plan (8 sur 8).
   - Termes : 3 nouveaux. Repris du glossaire tels quels : مَحْرَم, رِدَاء, عِمَامَة, مِحْرَاب, رَاتِب, أَفْذَاذ, بُرْغُوث, قَمْلَة, كَرَاهَةُ التَّنْزِيهِ, الْمَسَاجِدُ الثَّلَاثَةُ (ce dernier, déjà défini, a d'abord été ajouté en double puis retiré).
6. **Compréhension** :
   - 13 et 16c donnent la règle, puis la nuance hors de la mosquée ou l'objection.
   - 15 résume le long farʿ d'al-Ḥaṭṭāb sur les quatre imams sans en reprendre le détail (alerte non bloquante).

## Contrôles techniques
- `node --check` : sal-01-p33.js v33.1, glossaire-p3.js v1.85 : OK.
- `verif.js` (glossaires et p33) : 16 fiches, A 16 | B 16 | C 16 | D 16, 1 642 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 204 | B 1 204 | C 1 204 | D 1 204.
  - Première réponse de l'unité : B ; la dernière de l'unité 170 était C.
  - Aucune position répétée, jonctions comprises ; dernière réponse : C.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; chaque choix désigné est le bon.
- Termes des fiches identiques au glossaire (graphie, transcription, définition).
- `controle_site.py` : données de tout le site : 1 168 fiches de règles (plus les synthèses), 1 642 termes, erreurs 0, anomalies 0 ;
  rendu limité aux 22 fiches du faṣl sal-01-13 (le passage sur les 1 193 pages dépasse le temps d'exécution disponible) : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-15 (fin de l'unité 171)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -12 ✓ | sal-01-13 : squelette (83 segments) ; 01 à 16c ✓ (22 fiches)
Données : plan-p2.js v1.15 | manifeste.js v1.69 | glossaire-p3.js v1.85 | sal-01-p33.js v33.1 (≈ 111 Ko)
Quiz : A 1 204 | B 1 204 | C 1 204 | D 1 204 ; dernière réponse : C
Anomalies : 1 191 ; prochain n° = 1192 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 172 = sal-01-13-17, -18, -19, -19b, -19c, -20, -21, -21b (Mawāhib, t. 2, à partir de la p. 113, Shamela 569/663 ; al-Dardīr, t. 1, à partir de la p. 333, Shamela 21604/332), à la suite dans sal-01-p33.js
Textes attendus : aucun (lecture sur Shamela)
```
