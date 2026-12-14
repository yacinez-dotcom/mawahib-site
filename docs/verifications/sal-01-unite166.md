# Rapport de vérification — unité 166 (2026-12-14) : l'iqāma et la prière en cours (commencer, interrompre, achever, sortir)

**Unité :** fiches sal-01-12-11, -12, -13, -14, -14b, -14c, -15, -15b, à la suite dans `sal-01-p31.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 88–92 (Shamela 569, pages 638–642).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 323–325 (Shamela 21604, pages 322–324).
**Témoins :** al-Kharashī et al-ʿAdawī (91/374–376) ; al-Mawwāq (21611/583–588).
**Fichiers :**
- `data/lecons/sal/sal-01-p31.js` v31.2 (≈ 163 Ko). La partie est figée ; la suite ira dans `sal-01-p32.js`.
- `data/glossaire-p3.js` v1.80, avec 2 termes : انْصِرَافٌ عَنْ شَفْعٍ, طَعْنٌ فِي الْإِمَامِ.
- Inchangés : plan-p2.js v1.14, manifeste.js v1.67, le code.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite166\` sur le PC (décision du 2026-12-13).

## Audit
Pas d'audit : 4 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 119 fragments arabes, tous trouvés dans les pages lues (569/638–642 ; sharḥ et ḥāshiya 21604/322–324 ; al-Kharashī et al-ʿAdawī 91/374–376 ; al-Mawwāq 21611/583–588). À la fiche 15b, une citation d'al-Dardīr a été écourtée, car l'imprimé y colle deux mots (« أَمْ لَاثُمَّ »).
2. **Attributions** : chaque citation a été cherchée séparément dans Mawāhib, le sharḥ, la ḥāshiya, al-Kharashī, al-ʿAdawī et al-Mawwāq. Deux corrections ont été faites avant livraison :
   - 13 : la phrase « فَسَقَطَ قَوْلُ الْبِسَاطِيِّ » termine un passage cité, sans nom d'auteur, qui finit par « انْتَهَى ». Elle n'est donc pas un tarjīḥ d'al-Ḥaṭṭāb et a été déplacée dans les remarques.
   - 14 : la remarque tirée d'Ibn ʿArafa a été complétée par l'avis d'al-Lakhmī, d'après Ibn Ḥabīb, sur la première rakʿa du maghrib.
3. **Statuts** :
   - mashhūr :
     - 13 : l'avis de Mālik suivi par Khalīl (« وَصَرَّحَ فِي الشَّامِلِ بِتَشْهِيرِهِ ») ;
     - 14 : le maghrib complété à trois après deux rakʿa (« فَالْمَشْهُورُ: يُتِمُّ وَيَنْصَرِفُ », Ibn al-Ḥājib) ;
     - 15 : entrer avec l'imam même si l'on doit la prière précédente (« قَالَ الْهَوَّارِيُّ، وَهُوَ الْمَشْهُورُ »).
   - rājiḥ :
     - 11 : le witr pendant les tarāwīḥ (« أَصَحُّهُمَا الْمَنْعُ », al-Zanātī).
   - qawl :
     - 11 : Ibn Rushd, Hishām b. ʿAwwād ;
     - 13 : Ibn Rushd, ʿAbd al-Ḥaqq, al-Lakhmī et al-Māzarī ;
     - 14 : al-Majmūʿa et al-Mughīra ;
     - 15 : Ibn ʿAbd al-Ḥakam, et deux autres avis.
   - Les autres : `non_precise`.
   - Muʿtamad : confirmé par al-Dardīr et al-Dasūqī pour les 8 fiches.
   - Tarjīḥ d'al-Ḥaṭṭāb :
     - 11 : « لَا يَنْبَغِي » d'Ibn Rushd veut dire « interdit » ; la prière commencée après l'iqāma est valide ;
     - 12 : celui qui interrompt le fait de suivre un imam n'a pas à le refaire (« وَهُوَ كَذَلِكَ ») ;
     - 14 : la règle ne vaut pas pour le maghrib ; la troisième rakʿa achevée se complète comme obligatoire.
   - Hukm :
     - `haram` : 11 ;
     - `wajib` : 12, 13, 14, 14b, 14c, 15, 15b. Pour 12, 13 et 14, le passage ne donne pas de degré : la conduite à tenir est retenue, et une alerte le signale.
4. **Divergences notables** :
   - 11 : validité de la prière commencée après l'iqāma (ʿIyāḍ, par al-Qabbāb, contre ses Qawāʿid) ; le witr pendant les tarāwīḥ.
   - 12 : qui doit interrompre (le shaykh Sālim / « شب », par al-Dasūqī).
   - 13 : la surérogatoire sans inclinaison faite (la Mudawwana / Ibn Rushd / ʿAbd al-Ḥaqq).
   - 14 : ce qu'est « achever » une rakʿa (la fin des prosternations ou relever la tête) ; le ṣubḥ, assimilé au maghrib (al-Dardīr, al-Kharashī) ou non (al-Dasūqī, al-Misnāwī).
   - 15 : quatre avis pour celui qui doit encore la prière précédente.
5. **Langue** :
   - Titres et matn identiques au plan (8 sur 8).
   - Termes : 2 nouveaux. Repris du glossaire tels quels : إِقَامَة, رَاتِب, رَحْبَة, قَطْع, نَافِلَة, سَلَام, رَفْض, مُنَافٍ, عَقْدُ الرَّكْعَة, فَضْلُ الْجَمَاعَةِ, تَفْوِيض.
6. **Compréhension** : les règles pratiques de 12, 13 et 14 s'enchaînent selon les cas :
   - 12 : il risque de manquer une rakʿa ;
   - 13 : il ne la risque pas, dans une autre prière ;
   - 14 : il ne la risque pas, dans la même prière que l'imam.

   Une mise en situation de 15b (la cour de la mosquée) rappelle la limite entre « la maison » et la mosquée.

## Anomalies
Aucune nouvelle. Total : 1 188 ; prochain n° = 1189. Non résolus : 46, dont 4 alertes en attente : 1132, 1146, 1182, 1184.

## Contrôles techniques
- `node --check` : sal-01-p31.js v31.2 et glossaire-p3.js v1.80 : OK.
- `verif.js` (glossaires et p31) : 22 fiches, A 22 | B 22 | C 22 | D 22, 1 621 termes, erreurs 0, doublons 0.
- `quizstat.js` (tout le cours) : A 1 166 | B 1 166 | C 1 166 | D 1 166.
  - Première réponse de l'unité : A ; la dernière de l'unité 165 était D.
  - Aucune position répétée, jonctions comprises (p22 à p31) ; dernière réponse : B.
  - Chaque fiche a une mise en situation.
- `quizdump.js` : les 32 questions relues ; aucune erreur.
- Recherche des fragments : 119 sur 119.
- `controle_site.py` (tout le site) : données 1 132 fiches de règles (plus les synthèses), 1 621 termes, erreurs 0, anomalies 0 ; rendu 1 156 pages de fiches, termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## ÉTAT DU PROJET — 2026-12-14 (fin de l'unité 166)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.1 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.1 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.18
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01-01 à -11 ✓ | sal-01-12 : squelette (36 segments) ; 01 à 15b ✓ (22 fiches)
Données : plan-p2.js v1.14 | manifeste.js v1.67 | glossaire-p3.js v1.80 | sal-01-p31.js v31.2 (≈ 163 Ko, figé)
Quiz : A 1 166 | B 1 166 | C 1 166 | D 1 166 ; dernière réponse : B
Anomalies : 1 188 ; prochain n° = 1189 ; alertes en attente : 4 (1132, 1146, 1182, 1184)
Prochaine unité : 167 = sal-01-12-16, -16b, -17, -18, -19, -20, -21, -22 (les imams derrière qui la prière est nulle ; Mawāhib, t. 2, p. 92–97, Shamela 569/642–647 ; al-Dardīr, t. 1, p. 325–327, Shamela 21604/324–326), dans une nouvelle partie sal-01-p32.js (manifeste v1.68)
Textes attendus : aucun (lecture sur Shamela)
```
