# Rapport de vérification — unité 326 (2026-12-26) : fin de la partie saw-01-03, synthèse et audit

**Unité :** fiches saw-01-03-15, -16, -17, -18, -19, -19b, -20 (7 fiches) et synthèse saw-01-03-syn (tableau des 26 règles, quiz de 10 questions). **La partie saw-01-03 (ce qui rend le jeûne valable) est terminée.**
**Source :** Mawāhib al-Jalīl, t. 2, p. 424–427 (Shamela 569, pages 974–977).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 523–525 (Shamela 21604, pages 522–524).
**Témoins :** al-Kharashī et al-ʿAdawī (91/603–604) ; al-Mawwāq (21611/1011–1015) ; ʿUlaysh (21614/653–655).

**Fichiers :**
- `data/lecons/saw/saw-01-p3.js` v1.3 (≈ 130 Ko) ; figé : la partie saw-01-04 ouvrira `saw-01-p4.js` ;
- `data/glossaire-p3.js` v2.112 (1 terme : كُحْل) ; ≈ 192 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite326\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles des 7 fiches
1. **Traçabilité** : 31 citations arabes cherchées dans le texte des pages lues : 31 trouvées. Les phrases en français ont été relues, sans outil.
2. **Corrections à la relecture** : 16, l'explication de Sanad rendue à sa source (al-Kharashī) ; 18, l'avis d'Ibn Hilāl sur la fin de la nuit ajouté, et l'exemple mis en accord ; 19b, « il a mal agi » au lieu d'une traduction trop faible.
3. **Segment sans « ص »** : 19b ; la fiche suit al-Dardīr et les témoins.
4. **Statuts** : mashhūr : 16. Rājiḥ : 15 (choix d'al-Lakhmī), 19b (al-Qabbāb). Muʿtamad confirmé pour 15, 16, 18, 19, 19b et 20 ; pour 17, confirmé pour les liquides seulement. Tarjīḥ d'al-Ḥaṭṭāb : 16, 19. `wajib` 7.
5. **Divergences** : 15, 16 (dans les avis), 17 (objet solide ressorti de la gorge), 18, 19 (fumée du bois), 19b, 20. En 19b, l'avis retenu sur les glaires est contraire au texte de Khalīl : la règle pratique suit l'avis retenu.
6. **Choix de rédaction** : 16, mots simples et pudiques ; les remarques anciennes sur le lavement ne sont pas reprises. 16, 18, 19 : les textes ne parlent pas des piqûres, perfusions ou aérosols ; la fiche le dit et n'en déduit rien. Les exemples de santé renvoient au médecin.

## Audit de la partie saw-01-03
- **Plan et fiches** : 26 segments, 26 fiches, toutes `verifie`, dans le même ordre ; titres, titres arabes et matn identiques au plan (0 écart). Termes identiques au glossaire (0 écart). Chaque fiche a au moins 3 questions, dont une mise en situation.
- **Renvois** : aucun renvoi interne cassé. 14 annonce l'expiation dans la partie suivante (saw-01-04).
- **Anomalies** : n° 1832 à 1835 (plan) et 1869 à 1876.
- **Statuts** : `wajib` 23, `mubah` 3.
- **Muʿtamad** : non confirmé pour 03 ; partiel pour 17 ; confirmé pour les autres. **Tarjīḥ d'al-Ḥaṭṭāb** : 07, 08, 09, 14b, 16, 19.
- **Quiz** : 92 questions, synthèse comprise ; aucune position de réponse répétée deux fois de suite.
- **Limite** : l'audit contrôle la cohérence entre les fichiers. Les citations des unités 323 à 325 n'ont pas été recherchées de nouveau.

## Synthèse
Chaque réponse du quiz a été comparée à la règle pratique de la fiche citée : 02, 05, 06, 07, 10, 12, 14c, 18, 19 et 19b, 20.

## Anomalies (2 nouvelles)
- 1875 (18) : Mawāhib 569/975, phrase d'Abū l-Ḥasan « لَمْ يَكُنْ لَهُ أَيْضًا » ; al-Ḥaṭṭāb signale lui-même la faute et corrige : « لَمْ يَكُنْ عَلَيْهِ شَيْءٌ ». Résolue.
- 1876 (19b) : al-Dasūqī 21604/524, sur la salive, « بَعْدَ اجْتِمَاعِهِ » ; il manque sans doute « إلَّا », d'après ʿUlaysh (21614/655). Résolue.

Citées aussi : 1834 (15), 1835 (20). Dernier n° 1876 (n° 1717 annulé), soit 1 875 anomalies ; prochain n° = 1877. Non résolus : 55, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : saw-01-p3.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 139 termes.
- `quizstat.js` (tout le cours) : A 2 198 | B 2 198 | C 2 196 | D 2 193. Unité 326 : 32 questions (22 + synthèse 10) ; dernière réponse : D.
- Contrôle du site : 2 127 fiches chargées, erreurs 0, anomalies 0 ; rendu des 27 pages de la partie : termes coupés 0, quiz en échec 0, erreurs JS 0 ; synthèse regardée à l'écran.

## Verdict
7 fiches et 1 synthèse `verifie`. Partie saw-01-03 close.

## Suite
Prochaine unité : 327 = début de saw-01-04. Sources : Mawāhib t. 2, à partir de la p. 427 (569/977) ; al-Dardīr / al-Dasūqī t. 1, p. 525 (21604/524) ; al-Kharashī 91/604 ; al-Mawwāq 21611/1015 ; ʿUlaysh 21614/655. Ouvrir `saw-01-p4.js` (et l'inscrire au manifeste).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 326)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw-01-01 ✓ | saw-01-02 ✓ | saw-01-03 ✓ (26 fiches + synthèse) | bāb saw-01 : 76 fiches sur 159 | saw-02 : plan à détailler
Données : plan-p4.js v1.0 | manifeste.js v1.105 | glossaire-p3.js v2.112 | saw-01-p1.js v1.4, p2 v1.3 et p3 v1.3 figés
Quiz : A 2 198 | B 2 198 | C 2 196 | D 2 193 ; dernière réponse : D
Anomalies : dernier n° 1876 (n° 1717 annulé) ; prochain n° = 1877 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 327 = début de saw-01-04, Mawāhib t. 2, p. 427 et suivantes
Textes attendus : aucun (lecture sur Shamela)
```
