# Rapport de vérification — unité 305 (2026-12-26) : l'intention, le lieu, l'envoi au loin, la zakât donnée trop tôt

**Unité :** fiches zak-01-07-30, -31, -31b, -31c, -32, -32b, -33 (7 fiches), dans une nouvelle partie, `zak-01-p11.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 356–359 (Shamela 569, pages 906–909). Segments sans « ص » : 31b, 31c, 32b.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 500–501 (Shamela 21604, pages 499–500).
**Témoins :** al-Kharashī et al-ʿAdawī (91/576–578) ; al-Mawwāq (21611/947–952) ; ʿUlaysh (21614/617–618).

**Fichiers :**
- `data/lecons/zak/zak-01-p11.js` v1.0 (nouveau, ≈ 43 Ko) ;
- `data/manifeste.js` v1.100 (p11 ajouté) ;
- `data/glossaire-p3.js` v2.94 (2 termes : مَسَافَةُ الْقَصْرِ، مُسْتَحِقّ) ; ≈ 183 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le plan.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite305\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 42 fragments arabes cherchés par empreintes dans les pages lues : 41 trouvés ; le dernier est une lecture proposée (« الْمُجْتَازُ », n° 1797). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Homonymes** : le glossaire définit « فَيْء » comme l'ombre et « قَبْض » comme un geste de la prière. Ces mots ne sont donc pas donnés en termes ici : 31c explique « le trésor public », 33 dit « entre tes mains ».
3. **Statuts** :
   - **Muʿtamad** : confirmé pour les sept fiches. Pour 31b, l'envoi est confirmé, mais non son statut : obligatoire (al-Dardīr), recommandé (al-ʿAjmāwī, retenu par al-Dasūqī ; ʿUlaysh). La fiche porte `mandub` et le dit en alerte.
   - **Mashhūr** : 30 (al-Ḥaṭṭāb), 32b (Ibn al-Mawwāz, par al-Dasūqī).
   - **Rājiḥ** : 31b (al-ʿAjmāwī : « الْأَظْهَرُ », al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : aucun.
   - **Hukm** : `wajib` 5 (30, 31, 32, 32b, 33), `mandub` 1 (31b), `mubah` 1 (31c).
4. **Divergences notables** :
   - 30 : l'oubli de l'intention (Karīm ad-Dīn, par al-Kharashī) ;
   - 31 : l'argent, lieu du propriétaire ou lieu du bien ; les nouveaux venus ; la parole de Mālik sur l'Irak ;
   - 31c : louer ou vendre ;
   - 32b : al-Bājī ; al-Laqānī.
5. **Calculs** relus : 900 − 600 = 300 ; 5 000 / 40 = 125 ; 20 − 15 = 5 ; 30 − 10 = 20.
6. **Limite signalée** : 31 à 32b : les textes ne disent rien des États, des associations ni des virements d'aujourd'hui ; 31c : ils ne disent pas qui paie les frais quand on envoie de l'argent.

## Anomalies n° 1796 à 1798

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1796 | 30 | Al-Dasūqī (21604/499) : « وَالنِّيَّةُ الْحَكِيمَةُ كَافِيَةٌ ». | **Corrigé** d'après ʿUlaysh et la suite du texte : « الْحُكْمِيَّةُ ». |
| 1797 | 31 | Mawāhib (569/907), les nouveaux venus : « وَالْمُخْتَارُ لَا يُعْطَى ». | **Lecture proposée**, sans témoin : « الْمُجْتَازُ », celui qui ne fait que passer. |
| 1798 | 33 | Al-Dardīr et al-Dasūqī (21604/500) : « الْمُدَبَّرِ », plusieurs fois. | **Corrigé** d'après al-Kharashī : « الْمُدِيرِ ». |

Total : dernier n° 1798 (n° 1717 annulé), soit 1 797 anomalies ; prochain n° = 1799. Non résolus : 54 (le n° 1797 s'ajoute, sans effet sur la règle), dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p11.js, manifeste.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 093 termes.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Renvois vers des fiches à venir : 43 (dans 21), 36b (dans 23, 33), 34 (dans 31, 33), 37b (dans 31), 38 (dans 32b, 33).
- `quizstat.js` (tout le cours) : A 2 074 | B 2 073 | C 2 073 | D 2 073. Unité 305 : 29 questions ; première réponse : A (la dernière de l'unité 304 était C) ; dernière : C ; aucune position répétée. Les 29 réponses désignées ont été relues.
- Contrôle du site : 2 007 fiches chargées, erreurs 0, anomalies 0 ; rendu des 52 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0 ; écran de la fiche 31 regardé. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 306 = zak-01-07-34, -35, -36, -36b, -37, -37b, -38 (7 fiches). Sources : Mawāhib t. 2, p. 359 et suivantes (Shamela 569/909) ; al-Dardīr / al-Dasūqī t. 1, p. 501 et suivantes (21604/500) ; al-Kharashī à partir de 91/578 ; al-Mawwāq à partir de 21611/951 ; ʿUlaysh à partir de 21614/618. À la suite dans `zak-01-p11.js`.
À retenir : 34 : al-Mawwāq (Ibn Rushd, al-Kāfī) objecte que la zakât suffit, al-Bunānī et ʿUlaysh l'approuvent ; 36b : ʿUlaysh discute « ne suffit pas » (at-Tawḍīḥ : déconseillé) ; 36 : alerte sur les États d'aujourd'hui.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 305)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 33 ✓ (52 fiches sur 70)
Données : plan-p3.js v1.19 | manifeste.js v1.100 | glossaire-p3.js v2.94 | zak-01-p1 à -p10 figés | zak-01-p11.js v1.0
Quiz : A 2 074 | B 2 073 | C 2 073 | D 2 073 ; dernière réponse : C
Anomalies : dernier n° 1798 (n° 1717 annulé) ; prochain n° = 1799 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 306 = zak-01-07-34 à -38 (7 fiches), Mawāhib t. 2, p. 359 et suivantes, dans zak-01-p11.js
Textes attendus : aucun (lecture sur Shamela)
```
