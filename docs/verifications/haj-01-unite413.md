# Vérification — unité 413 : haj-01-18-06 à -13, ce qui coûte une bête, la ʿoumra, terminer et refaire un pèlerinage annulé

**Source :** Mawāhib al-Jalīl, t. 3, p. 167–169 (Shamela 569, pages 1276–1278).
**Croisement :** al-Sharḥ al-kabīr et Ḥāshiyat al-Dasūqī, t. 2, p. 68–69 (Shamela 21604, pages 618–619).
**Témoins :** al-Kharashī et al-ʿAdawī (91/713–714) ; al-Mawwāq (21611/1269–1271) ; ʿUlaysh (21614/852–855) ; at-Tawḍīḥ (14442/1140–1150).

**Fichiers :** `haj-01-p15.js` v1.2 (≈ 144 Ko). Aucun terme nouveau. Code, plan, manifeste et glossaire inchangés.

**Livraison :** commit sur `main` (GitHub) et copie dans `livrables\unite413\` sur le PC. Rapport non enregistré dans le Projet, qui est plein.

## Contrôles
1. **Traçabilité** : citations arabes recherchées par outil dans les pages lues ; celles que le matn entre parenthèses coupe, vérifiées à l'œil. Le français a été relu, sans outil.
2. **Sujets intimes (06, 07, 13)** : mots simples et pudiques, aucune scène de rapport.
3. **06** : longues caresses : ajout d'al-Ḥaṭṭāb, en `tarjih_hattab`.
4. **09** : averti avant ʿArafa la deuxième année : deux façons de clore l'ancien pèlerinage (al-Ḥaṭṭāb ; al-Dardīr) : en `divergences`, et la règle renvoie à un savant.
5. **10** : le remplacement tient-il lieu du pèlerinage obligatoire ? Désaccord en `divergences`.
6. **11, 12** : `mashhur` écrit par al-Kharashī (11) et Ibn Shās (12).
7. **07, 08, 11, 12, 13** : sans « ص » : l'alerte le dit.
8. **Non traité par les textes, signalé** : les quotas de visas (10).
9. **Statuts juridiques** : `haram` 2, `wajib` 6. Muʿtamad confirmé pour les huit (en partie pour la 09).

## Anomalies (6 nouvelles)
| N° | Fiche | Texte | Lecture retenue |
|---|---|---|---|
| 2543 | 06 | al-Mawwāq 21611/1269 « وَهَدْيُهُ مَمْنُوعَةٌ… » (phrase brouillée) | « فَلْيُهْدِ بَدَنَةً » (14442/1143). Le sens change |
| 2544 | 06 | al-Ḥaṭṭāb 569/1276 « وَتَغْلِبُ الْقُوَّةُ » | « اللَّذَّةُ » (14442/1143). Le sens change |
| 2545 | 07 | al-Dardīr 21604/618 « وَلَوْ بِشَرْطٍ » | « وَلَوْ بِشَوْطٍ » (91/713). Le sens change |
| 2546 | 08 | al-Mawwāq 21611/1271 « نَقْضًا » | « قَضَاءً » (21604/619). Le sens change |
| 2547 | 10 | al-Mawwāq 21611/1269 « مَا أَبْدَاهُ » | « مَا أَفْسَدَهُ » (contexte). Le sens change |
| 2548 | 12 | ʿUlaysh 21614/854 « الْجَابِرُ وَالنُّسُكِيُّ » | « الْجَابِرُ النُّسُكِيُّ » (91/714). Même sens |

Citées aussi : 2480, 2481.
Dernier n° 2548 (n° 1717 annulé), soit 2 547 anomalies ; prochain n° = 2549. Non résolues : 69, dont 8 alertes en attente : 1132, 1146, 1182, 1184, 1193, 1261, 1271, 1295.

## Contrôles techniques
- `node --check` : OK. `verif.js` (haj) : erreurs 0 ; 2 253 termes.
- `quizstat.js` (tout le cours) : A 2 684 | B 2 684 | C 2 684 | D 2 684. Unité : 24 questions, 6 par position ; dernière réponse : C.
- Contrôle du site : 2 697 fiches chargées, erreurs 0, anomalies 0 ; rendu des 8 pages : termes coupés 0, quiz en échec 0, erreurs JS 0.

## Verdict
8 fiches `verifie`.

## Suite
Prochaine unité : 414 = haj-01-18-14 à -20 (la bête offerte en avance, les trois bêtes, la ʿoumra en plus, la femme que l'on a forcée, la séparation du couple, la date) ; ton grave pour -17 et -18. Sources : Mawāhib 569/1278 ; al-Dardīr / al-Dasūqī 21604/619–620 ; al-Kharashī 91/714–716 ; al-Mawwāq 21611/1271 et suivantes ; ʿUlaysh 21614/855 et suivantes ; at-Tawḍīḥ 14442/1140, 1143–1148. Après la partie 18, planifier la suite à partir de 569/1279 (« وَحَرُمَ بِهِ وَبِالْحَرَمِ »).
En attente de l'accord de l'utilisateur : étape 2 du site (chargement par kitāb).

## ÉTAT DU PROJET — 2026-12-31 (fin de l'unité 413)
```
Livre du pèlerinage : [█████████████████░░░] 87 % (263 pages sur 301) ; plan : 88 % (264 pages)
Site : B0 v1.5 ✓ | B1 ✓ | B2 v1.2 ✓ | B3 ✓ | B4 ✓ | B5 ✓ | B6 v1.4 ✓ | B7 v1.1 ✓ | B8 ✓ ; contrat v1.20
Cours : Module 0 ✓ | tah-01 ✓ | sal-01 ✓ | zak-01 ✓ | saw ✓ | haj-01-01 à -17 ✓ | haj-01-18 : 13 sur 27
Données : plan-p5.js v1.9 | manifeste.js v1.127 | glossaire-p4.js v1.41 | haj-01-p15.js v1.2
Quiz : A 2 684 | B 2 684 | C 2 684 | D 2 684 ; dernière réponse : C
Anomalies : dernier n° 2548 (n° 1717 annulé) ; prochain n° = 2549 ; alertes en attente : 8
Prochaine unité : 414 = haj-01-18-14 à -20
Textes attendus : aucun (lecture sur Shamela)
```
