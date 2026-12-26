# Rapport de vérification — unité 310 (2026-12-26) : la zakât al-fitr : la mesure, qui la doit, le moment, l'aliment

**Unité :** fiches zak-01-08-01, -02, -03, -04, -05, -05b (6 fiches), dans une nouvelle partie, `zak-01-p12.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 364–370 (Shamela 569, pages 914–920). Tous les segments ont un « ص » (05 et 05b partagent le même).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 504–506 (Shamela 21604, pages 503–505).
**Témoins :** al-Kharashī et al-ʿAdawī (91/581–583) ; al-Mawwāq (21611/959–964) ; ʿUlaysh (21614/623–625).

**Fichiers :**
- `data/lecons/zak/zak-01-p12.js` v1.0 (nouveau, ≈ 39 Ko) ;
- `data/manifeste.js` v1.101 (p12 ajouté) ;
- `data/glossaire-p3.js` v2.98 (3 termes : أَقِط، قُوت، عِيَال) ; ≈ 185 Ko ;
- inchangés : le code, le plan.

## Contrôles
1. **Traçabilité** : 37 fragments arabes cherchés par empreintes dans les pages lues : 36 trouvés ; le dernier est une lecture proposée, « مِنْ السِّتَّةِ » (n° 1813). Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Correction à la relecture** : 01 : une phrase attribuait l'essai de la mesure à « un savant qui avait un vieil étalon chez lui » ; le texte dit que c'est l'auteur du *Qāmūs* qui l'a fait. Corrigé, puis contrôles refaits.
3. **Statuts** :
   - **Muʿtamad** : confirmé pour 01, 02, 03, 05 ; **04 : non tranché** (deux avis répandus) ; **05b : différent d'al-Ḥaṭṭāb** (rejeté par al-Dardīr).
   - **Mashhūr** : 01, 02, 03, 04 (deux), 05b.
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 01 (une partie de mesure pour un proche), 05 (le ramadan), 05b (les neuf aliments ; ash-Shabībī).
   - **Hukm** : `wajib` 5, `mubah` 1 (05b).
4. **Donner de l'argent** (05) : la Mudawwana (Mālik) refuse ; Ibn al-Qāsim, transmis par ʿĪsā, accepte si c'est fait. Les deux avis sont donnés avec leurs auteurs.
5. **Calcul** relu : 5 × 4 = 20.
6. **Limites signalées** : 01 : une mesure de volume, sans équivalent en kilos ; 05 : rien sur les aliments préparés d'aujourd'hui.

## Anomalies n° 1811 à 1815

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1811 | 01 | Al-Dardīr (21604/503) : « كُلُّ مُدٍّ رِطْلٌ بِالْبَغْدَادِيِّ ». | **Corrigé** d'après al-Ḥaṭṭāb, al-Kharashī et le calcul d'al-Dasūqī : « رِطْلٌ وَثُلُثٌ ». |
| 1812 | 01 | Al-Dardīr et ʿUlaysh : l'appel « dans les rues de Médine ». | **Corrigé** par al-Dasūqī et d'après al-Ḥaṭṭāb : « La Mecque ». |
| 1813 | 05 | Mawāhib (569/918, 919) : « مِنْ السُّنَّةِ » (avis d'Ashhab). | **Lecture proposée** : « مِنْ السِّتَّةِ », « des six premiers » ; la suite parle des trois autres aliments. |
| 1814 | 05 | Mawāhib (569/920) : « يُجْزِئُ بِزَيْفِهِ ». | **Corrigé** d'après al-Dasūqī et al-Mawwāq : « بِرَيْعِهِ », avec le supplément. |
| 1815 | 01 | Mawāhib (569/915), ar-Rajrājī : quatre doubles poignées pour le moudd. | **Corrigé** par le sens, d'après ad-Dāwūdī (569/916), al-Dardīr et al-Mawwāq : pour le sâʿ. |

Total : dernier n° 1815 (n° 1717 annulé), soit 1 814 anomalies ; prochain n° = 1816. Non résolus : 54, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : trois fichiers OK. `verif.js` : erreurs 0, doublons 0 ; 2 104 termes.
- Renvois vers des fiches à venir : 06e et 17 (dans 01), 07 (dans 04), 08 et 15 (dans 05).
- `quizstat.js` : A 2 101 | B 2 100 | C 2 100 | D 2 101 ; 25 questions, aucune position répétée ; dernière réponse : A. Les réponses désignées ont été relues.
- Site : 2 031 fiches chargées, erreurs 0, anomalies 0 ; rendu des 6 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0 ; écran de la fiche 05 regardé. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
6 fiches `verifie`.

## Suite
Prochaine unité : 311 = zak-01-08-06, -06b, -06c, -06d, -06e, -06f, -07 (7 fiches), à la suite dans `zak-01-p12.js`.
