# Rapport de vérification — unité 107 (2026-12-02) : début du faṣl sal-01-04 (couvrir sa ʿawra)

**Unité :** sal-01-04-01a, -01b, -01c, -02, -03a, -03b, -04 (segments 01 à 04 du faṣl).
**Source :** Mawāhib al-Jalīl, t. 1, p. 497–500 (Shamela 569, pages 496–499).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 211–214 (Shamela 21604, pages 210–213).
**Fichiers :** `data/lecons/sal/sal-01-p10.js` v10.0 (nouvelle partie, ≈ 67 Ko) ; `data/manifeste.js` v1.46 ; `data/plan.js` v2.00 ; `data/glossaire-p3.js` v1.24 ; `docs/sources/plan-historique.md` (nouveau).

## Taille de plan.js (décision attendue depuis l'unité 102)
`plan.js` faisait 194 416 octets (limite 200 Ko). Un vrai découpage en deux fichiers demanderait de toucher le socle (B0) : `definirPlan` refuse une seconde définition (« Le plan est défini deux fois »). On a donc gardé un seul fichier et on a seulement **déplacé l'historique des versions v1.1 à v1.99** (≈ 24 Ko d'en-tête) dans `docs/sources/plan-historique.md`, sans changer le texte. Aucun code n'est modifié. `plan.js` v2.00 : 171 994 octets (≈ 28 Ko de marge, soit une vingtaine d'unités). Le jour où il faudra vraiment le découper, ce sera une modification de B0, à décider par l'utilisateur.

## Découpage
- 01a : condition de validité ou simple obligation (le « خِلَافٌ » de Khalīl) ; souvenir et pouvoir.
- 01b : le vêtement épais ; le prêt à accepter ; la demande.
- 01c : faute de mieux, l'impur ou la soie ; la soie d'abord. **Non commenté par al-Ḥaṭṭāb** (lemme « إلَى قَوْلِهِ خِلَافٌ ») : rédigé d'après al-Dardīr et al-Dasūqī, avec alerte.
- 02 : même seul et dans le noir ; le vêtement qui tombe pendant la prière (deux furūʿ).
- 03a : la ʿawra de l'homme (nombril-genou ; la cuisse).
- 03b : la servante, même en partie libre, et la femme libre devant une femme.
- 04 : la femme libre devant un homme étranger ; la tentation ; le regard de l'homme.
- Segment manqué par le squelette : « وَأَعَادَتْ لِصَدْرِهَا وَأَطْرَافِهَا بِوَقْتٍ », absent du « ص » de Mawāhib (vérifié sur 569/488–512) ; ajouté au plan comme **sal-01-04-04b**, à rédiger avec 05 (unité 108).

## Contrôles
1. **Traçabilité** : 138 fragments cités, tous retrouvés dans 569/495–500 et 21604/209–214 (un seul « manquant » attendu : le titre du bāb dans l'en-tête). Contrôle par source : les 66 fragments absents de Mawāhib sont tous attribués à al-Dardīr, à al-Dasūqī ou au matn. Corrections faites pendant le contrôle : « الْمَعْرُوفُ » cité sans son « وَ » (deux fois) ; « الْوَاصِفِ » cité sans son « كَ » ; une lecture adoptée du matn (« أَوْ نَجِسٍ ») et un segment absent de la source (« وَأَعَادَتْ … ») retirés des guillemets.
2. **Matn** : segment 01 donné en entier d'après al-Dardīr (Mawāhib n'en cite que le début) ; « سَتْرُ » corrigé (n° 893).
3. **Attributions** : la phrase « انْتَهَى مِنْ شَرْحِهِ عَلَى الْمُخْتَصَرِ » est rattachée à al-Aqfahsī, dernier nommé (alerte) ; le sujet de « ثُمَّ ذَكَرَ » (Abū l-Faraj / al-Qāḍī Ismāʿīl) reste incertain (alerte) ; « الشَّيْخِ » chez al-Qalshānī = l'auteur de la Risāla, d'après le contexte (alerte). Divergence d'attribution relevée : al-Ḥaṭṭāb donne al-Qāḍī Ismāʿīl, al-Abharī et Ibn Bukayr pour « obligation sans condition », al-Dasūqī pour la sunna.
4. **Statuts** : « الْمَعْرُوفُ » (Ibn ʿAṭāʾ Allāh) noté `non_precise` selon nos conventions ; « الْمَشْهُورُ » d'al-Qabas, de Saḥnūn (fiche 02) et d'al-Madkhal (03a, 03b) notés `mashhur` ; rien de deviné. Muʿtamad confirmé pour les 7 fiches ; en 04, la question du visage en cas de tentation reste « non tranchée » (trois avis chez al-Dasūqī).
5. **Divergences notables** : 01a, al-Dardīr (le pouvoir seul) contre al-Dasūqī (souvenir et pouvoir) ; 03b, al-Qabbāb (l'affranchie en partie = femme libre) contre al-Dardīr et al-Dasūqī, et la femme non musulmane (al-Dasūqī) ; 04, obligation de couvrir le visage en cas de tentation.
6. **Langue** : 13 termes ajoutés à `glossaire-p3.js` v1.24 (عَوْرَةٌ مُغَلَّظَة، عَوْرَةٌ مُخَفَّفَة، إِعَارَة، نَجِسُ الذَّات، خَلْوَة، سَوْأَتَان، فَخِذ، أَمَة، حُرَّة، شَائِبَةُ حُرِّيَّةٍ، أُمُّ وَلَدٍ، أَجْنَبِيّ، فِتْنَة). Déjà définis et laissés dans les fiches : عَوْرَة، كَثِيف، سُرَّة، رُكْبَة، مِنَّة، مَحْرَم، حَرِير، مُتَنَجِّس، مُتَجَالَّة. **Point ouvert** : « كَثِيف » (glossaire-p2 : « poil épais ») et « مِنَّة » (sens du don) ont ici un autre emploi ; l'infobulle de B4 montrera la première définition (même cas que « حَدّ » et « قَضَاء »).
7. **Compréhension** : règles pratiques autonomes ; les sujets délicats (regard, tentation) sont rapportés tels que les donnent les textes, sans avis personnel.

## Anomalies (n° 893 à 897)
| N° | Lieu | Constat | Suite |
|---|---|---|---|
| 893 | 569/496, lemme du segment 01 | « هَلْ سَتَرَ عَوْرَتَهُ » vocalisé comme un verbe ; al-Dasūqī : « بِفَتْحِ السِّينِ لِأَنَّهُ مَصْدَرٌ » ; al-Dardīr : « سَتْرُ عَوْرَتِهِ » | **Corrigé** (matn de 01a–01c, titre du plan) |
| 894 | 21604/211, al-Dardīr | « التَّقْيِيدُ بِالْقُدْرَةِ فِي فَقَطْ » : « فِي » en trop | Signalé, sans effet (citation coupée avant) |
| 895 | 569/497, citation d'al-Tawḍīḥ | « كَحُكْمِ الرِّجْلِ مَعَ الرَّجُلِ » : « الرِّجْلِ » (le pied) pour « الرَّجُلِ » | Signalé, sans effet |
| 896 | 569/499, lemme du segment 05 | « لَا رِجْلًا » (« non la jambe ») ; al-Dardīr : « لَا رَجُلٌ » ; le commentaire d'al-Ḥaṭṭāb (« بِخِلَافِ الرَّجُلِ إذَا صَلَّى مَكْشُوفَ الْفَخْذِ ») donne le même sens | **Corrigé dans le plan** (titres de 05) ; fiche à l'unité 108 |
| 897 | 21604/212, al-Dasūqī | « فَعَوْرَةُ الْحُرَّةِ الْمُسْلِمَةُ » (ḍamma pour kasra) | Signalé, sans effet |

Total : 897. Non résolus : 813, 829, 853, 854, 870, 877, 882, 887, 889, 892, 894, 895, 897 (tous sans effet sur les règles). Pas d'audit à cette unité (fait à l'unité 106) ; le prochain audit portera sur les n° 893 à 897 et suivants.

## Contrôles techniques
- `node --check` : sal-01-p10.js v10.0, plan.js v2.00, glossaire-p3.js v1.24, manifeste.js v1.46 : OK.
- `verif.js` : p10, 7 fiches, A 7 | B 7 | C 7 | D 7, erreurs 0 ; glossaires : 1 345 termes, doublons 0.
- `quizstat.js` (cours) : A 739 | B 739 | C 739 | D 739 ; première réponse de l'unité A (fin 106 : B) ; aucune position répétée d'une question à l'autre ; dernière réponse : B.
- `quizdump.js` : relecture des 28 questions ; une erreur corrigée (01c, Q1 : la bonne réponse désignait « Je prie nu »).
- `controle_site.py` (copie de contrôle : socle, blocs, glossaires, plan v2.00, p10) : erreurs du socle 0, erreurs JS 0, quiz en échec 0, termes coupés 0.

## Verdict
7 fiches `verifie`.
