# Paquet de mise à jour du dépôt — état de l'unité 98 (2026-11-29)

Ce dossier est le site complet. Il part du dépôt GitHub tel qu'il est sur `main` (commit `6394c6f`, unité 71), avec en plus tout ce qui a pu être reconstitué depuis.

## Fichiers mis à jour ou ajoutés

Données :
- `data/plan.js` v1.91 (dépôt : v1.64)
- `data/manifeste.js` v1.43 (dépôt : v1.33)
- `data/glossaire-p2.js` v1.84 (dépôt : v1.75). Reconstitué : v1.75 du dépôt, plus les 104 termes des unités 72 à 81 recopiés de la v1.84 du Projet.
- `data/glossaire-p3.js` v1.15 (nouveau)
- `data/lecons/sal/sal-01-p5.js` v5.4, `sal-01-p6.js` v6.3, `sal-01-p7.js` v7.0 (nouveaux). La v5.4 coupe une citation de 13a après le terme « اللَّيْلُ الشَّرْعِيُّ ». `controle_site.py` le signalait comme terme coupé. Le sens ne change pas.

Documents :
- `docs/verifications/sal-01-unite90.md` à `sal-01-unite98.md`
- ce fichier

## Ce qui manque encore (à ajouter avant de publier)

**Aucun fichier de leçons ne manque plus**, mais deux sont incomplets. `sal-01-p2.js` est recréé le 2026-12-01 en v2.0r avec l'unité 82 (rapport `sal-01-unite82-refaite.md`) ; il lui manque l'unité 83 (sal-01-01-12 à -15b, v2.1r). `sal-01-p1.js` est recréé le 2026-11-30 en v1.1r avec les unités 80 et 81 (rapports `sal-01-unite80-refaite.md` et `sal-01-unite81-refaite.md`) : il est complet. `tah-01-p35.js` (v21.1r, unités 72–73) et `tah-01-p36.js` (v22.1r, unités 74–75) sont refaits en entier le 2026-11-30 (rapports `tah-01-unite72-refaite.md` à `tah-01-unite75-refaite.md`). `tah-01-p37.js` est recréé le même jour en v23.2r avec les unités 76 à 78, synthèse du faṣl comprise (rapports `tah-01-unite76-refaite.md` à `tah-01-unite78-refaite.md`) : il est complet. `sal-01-p3.js` v3.3 et `sal-01-p4.js` v4.2 ont été récupérés (`unite89-fichiers.zip`) et sont dans ce paquet ; il reste à `sal-01-p4.js` la synthèse de l'unité 90 (v4.3).

| Fichier | Unités | Dernière version | Où le retrouver |
|---|---|---|---|
| `data/lecons/sal/sal-01-p2.js` | 83 | v2.1 | présent en v2.0r (unité 82) ; l'unité 83 (sal-01-01-12 à -15b) est à refaire |
| `data/lecons/sal/sal-01-p4.js` | 90 | v4.3 | présent en v4.2 ; la synthèse `sal-01-01-syn` est à refaire |

Le site s'ouvre sans erreur : le socle ne signale plus de fichier introuvable. Seules manquent à l'affichage les six fiches de l'unité 83 et la synthèse de l'unité 90. Contrôle fait sur ce paquet (2026-12-01, après l'unité 82 refaite) : 669 fiches et 1 288 termes chargés, sans doublon ni erreur du socle ; les 45 fiches du faṣl sal-01-01 s'affichent, aucun terme coupé, aucun quiz en échec, aucune erreur JS.

**Documents des unités 72 à 89**, qui sont dans le Projet Claude mais pas ici :
- `docs/verifications/tah-01-unite72.md` à `-unite78.md` et `sal-01-unite79.md` à `-unite89.md` ;
- `docs/sources/sal-01-segments.md` ;
- `docs/reprise-A-LIRE-unite76.md`.

Ils sont aussi dans les correctifs et les zips de ces unités.

`docs/changelog-2.md`, `docs/sources/anomalies-textes-2.md` et `docs/reprise.md` sont restés à l'unité 71. Les lignes de journal et les sections d'anomalies des unités 72 à 98 sont dans les rapports, à reporter.

## Mise à jour du dépôt

1. Copier ce dossier sur le dépôt local, en remplaçant les fichiers existants.
2. Ajouter les sept fichiers de leçons, en prenant **la dernière version de chacun** (tableau ci-dessus).
3. Ouvrir `index.html` : le panneau d'erreurs du socle ne doit plus rien signaler.
4. `git add -A && git commit -m "Unités 72 à 98" && git push`.

Ne pas appliquer en plus les correctifs `unite90.patch` à `unite98.patch` : leur contenu est déjà dans ce paquet.
