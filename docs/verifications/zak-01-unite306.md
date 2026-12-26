# Rapport de vérification — unité 306 (2026-12-26) : ce qui ne suffit pas, la contrainte, l'envoi au loin, la zakât donnée en avance

**Unité :** fiches zak-01-07-34, -35, -36, -36b, -37, -37b, -38 (7 fiches), à la suite dans `zak-01-p11.js`.
**Source :** Mawāhib al-Jalīl, t. 2, p. 359–362 (Shamela 569, pages 909–912) ; p. 356 pour la valeur. Segments sans « ص » : 36b, 37b.
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 1, p. 501–502 (Shamela 21604, pages 500–501).
**Témoins :** al-Kharashī et al-ʿAdawī (91/577–579) ; al-Mawwāq (21611/952–955) ; ʿUlaysh (21614/618–620).

**Fichiers :**
- `data/lecons/zak/zak-01-p11.js` v1.1 (≈ 85 Ko) ;
- `data/plan-p3.js` v1.20 (titre de 34 précisé : « selon Khalīl ») ; ≈ 183 Ko : ouvrir `plan-p4.js` avant 200 Ko ;
- `data/glossaire-p3.js` v2.95 (2 termes : جَائِر، تَعْجِيل) ; ≈ 184 Ko : ouvrir `glossaire-p4.js` avant 200 Ko ;
- inchangés : le code, le manifeste.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite306\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Audit
Pas d'audit : 8 alertes en attente (seuil : plus de 8).

## Contrôles
1. **Traçabilité** : 36 fragments arabes cherchés par empreintes dans les pages lues : 36 trouvés. Le contrôle porte sur les citations ; les phrases en français ont été relues, sans outil.
2. **Statuts** :
   - **Muʿtamad** : confirmé pour 35, 36, 37, 37b, 38 ; 36b : confirmé pour l'argent donné à la place d'une récolte ou du bétail, étendu par al-Dasūqī à la valeur en général ; **34 : partagé** (al-Dardīr : ne compte pas ; al-Mawwāq, al-Bunānī, ʿUlaysh : compte).
   - **Mashhūr** : 36b (at-Tawḍīḥ, par al-Dasūqī), 37 (Ibn al-Ḥājib ; al-Burzulī), 38 (al-Mudawwana ; Ibn al-Qāsim, al-Kharashī).
   - **Rājiḥ** : 36b (al-Misnāwī, par al-Dasūqī).
   - **Tarjīḥ d'al-Ḥaṭṭāb** : 38, la limite d'un mois (« وَهُوَ الظَّاهِرُ ») ; formulé avec prudence (« semble »).
   - **Hukm** : `haram` 3 (34, 36, 37b), `makruh` 2 (36b, 38), `wajib` 1 (35), `mubah` 1 (37).
3. **Khalīl et l'avis le plus fort** : 34 et 36b : la règle de Khalīl est contestée par des savants de l'école. Le titre porte « selon Khalīl » et la règle pratique donne les deux positions.
4. **Divergences notables** :
   - 35 : la bonne foi ; l'autorité et l'argent encore récupérable ;
   - 36 : Ibn Rushd, ce que prennent les gouvernants compte ;
   - 36b : le tri d'al-Dardīr, inconnu d'al-Misnāwī ; les objets (fiche 23) ;
   - 37 : le gouvernant qui prend pour lui ;
   - 38 : Ashhab ; la durée, de un jour à deux mois.
5. **Calculs** relus : 4 000 / 40 = 100 ; 30 − 10 = 20.
6. **Limite signalée** : 35 à 37 : les textes ne disent rien des États ni des impôts d'aujourd'hui.

## Anomalies n° 1799, 1800

| N° | Fiche | Constat | Résultat |
|---|---|---|---|
| 1799 | 36 | Al-Kharashī (91/578) : « أَوْ طَاعَ بِدَفْعِهَا لِجَائِزٍ ». | **Corrigé** d'après les autres textes : « لِجَائِرٍ ». |
| 1800 | 36b | Al-Dardīr (21604/501), les objets : « لَمْ يَجُزْ ». | **Corrigé** par le sens : « لَمْ يُجْزِ », « ne suffit pas ». |

Total : dernier n° 1800 (n° 1717 annulé), soit 1 799 anomalies ; prochain n° = 1801. Non résolus : 54, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : zak-01-p11.js, plan-p3.js, glossaire-p3.js : OK. `verif.js` : erreurs 0, doublons 0 ; 2 095 termes.
- Titres, titres arabes et matn repris du plan par script ; termes repris du glossaire par script (0 écart). Un seul renvoi vise une fiche à venir : 43 (dans 21).
- `quizstat.js` (tout le cours) : A 2 082 | B 2 081 | C 2 080 | D 2 080. Unité 306 : 30 questions ; première réponse : D (la dernière de l'unité 305 était C) ; dernière : B ; aucune position répétée. Les 30 réponses désignées ont été relues.
- Contrôle du site : 2 014 fiches chargées, erreurs 0, anomalies 0 ; rendu des 59 fiches du faṣl : termes coupés 0, quiz en échec 0, erreurs JS 0. Les autres pages n'ont pas été rendues de nouveau.

## Verdict
7 fiches `verifie`.

## Suite
Prochaine unité : 307 = zak-01-07-39, -39b, -40, -40b, -41, -41b, -41c (7 fiches). Sources : Mawāhib t. 2, p. 362 et suivantes (Shamela 569/912) ; al-Dardīr / al-Dasūqī t. 1, p. 502–503 (21604/501–502) ; al-Kharashī à partir de 91/579 ; al-Mawwāq à partir de 21611/955 ; ʿUlaysh à partir de 21614/620. À la suite dans `zak-01-p11.js`.
Ensuite : 308 = -42, -43, -43b, -43c, puis la synthèse et l'audit de fin de faṣl.
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-26 (fin de l'unité 306)
```
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 : 11 fuṣūl ✓ | sal-01 : 21 fuṣūl ✓ | zak-01-01 à -06 ✓ | zak-01-07 : 01 à 38 ✓ (59 fiches sur 70)
Données : plan-p3.js v1.20 | manifeste.js v1.100 | glossaire-p3.js v2.95 | zak-01-p1 à -p10 figés | zak-01-p11.js v1.1
Quiz : A 2 082 | B 2 081 | C 2 080 | D 2 080 ; dernière réponse : B
Anomalies : dernier n° 1800 (n° 1717 annulé) ; prochain n° = 1801 ; alertes en attente : 8 (1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295)
Prochaine unité : 307 = zak-01-07-39 à -41c (7 fiches), Mawāhib t. 2, p. 362 et suivantes, dans zak-01-p11.js
Textes attendus : aucun (lecture sur Shamela)
```
