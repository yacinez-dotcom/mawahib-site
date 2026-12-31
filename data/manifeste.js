/* Données — Manifeste — v1.128 — liste des fichiers de données chargés par le socle (B0), dans l'ordre.
   Ajouter un bāb = créer data/lecons/<kitab>/<kitab>-<bab>.js puis ajouter son chemin ci-dessous.
   v1.3 : tah-01 découpé en parties de moins de 200 Ko (tah-01-p1.js à tah-01-p4.js), voir docs/contrat.md §5.
   v1.4 : ajout de tah-01-p5.js (unité 11).
   v1.5 : ajout de tah-01-p6.js (unité 13).
   v1.6 : ajout de tah-01-p7.js (unité 15).
   v1.7 : ajout de tah-01-p8.js (unité 18).
   v1.8 : ajout de tah-01-p9.js (unité 20).
   v1.9 : ajout de tah-01-p10.js (unité 22).
   v1.10 : ajout de data/glossaire-p2.js (suite du glossaire) et de tah-01-p11.js (unités 23 et 24).
   v1.11 : ajout de tah-01-p12.js (unité 25).
   v1.12 : ajout de tah-01-p13.js (unité 27).
   v1.13 : ajout de tah-01-p14.js (unité 29).
   v1.14 : ajout de tah-01-p15.js (unité 31).
   v1.15 : ajout de tah-01-p16.js (unité 33).
   v1.16 : ajout de tah-01-p17.js (unité 35).
   v1.17 : ajout de tah-01-p18.js (unité 37).
   v1.18 : ajout de tah-01-p19.js (unité 39).
   v1.19 : ajout de tah-01-p20.js (unité 42).
   v1.20 : ajout de tah-01-p21.js (unité 44).
   v1.21 : ajout de tah-01-p22.js (unité 46).
   v1.22 : ajout de tah-01-p23.js (unité 48).
   v1.23 : ajout de tah-01-p24.js (unité 50).
   v1.24 : ajout de tah-01-p25.js (unité 52).
   v1.25 : ajout de tah-01-p26.js (unité 54).
   v1.26 : ajout de tah-01-p27.js (unité 56).
   v1.27 : ajout de tah-01-p28.js (unité 58).
   v1.28 : ajout de tah-01-p29.js (unité 60).
   v1.29 : ajout de tah-01-p30.js (unité 62, début du faṣl tah-01-09).
   v1.30 : ajout de tah-01-p31.js (unité 64).
   v1.31 : ajout de tah-01-p32.js (unité 66).
   v1.32 : ajout de tah-01-p33.js (unité 68).
   v1.33 : ajout de tah-01-p34.js (unité 70).
   v1.34 : ajout de tah-01-p35.js (unité 72, début du faṣl tah-01-10).
   v1.35 : ajout de tah-01-p36.js (unité 74, début du faṣl tah-01-11).
   v1.36 : ajout de tah-01-p37.js (unité 76).
   v1.37 : ajout de data/lecons/sal/sal-01-p1.js (unité 80, début du Kitāb al-Ṣalāt).
   v1.38 : ajout de data/glossaire-p3.js (suite du glossaire) et de data/lecons/sal/sal-01-p2.js (unité 82).
   v1.39 : ajout de data/lecons/sal/sal-01-p3.js (unité 84).
   v1.40 : ajout de data/lecons/sal/sal-01-p4.js (unité 87) ; fichier reconstruit d'après la v1.38 du Projet et la ligne
           de l'unité 84 (la v1.39 n'était ni dans le dépôt ni dans le zip de l'unité 85).
   v1.41 : ajout de data/lecons/sal/sal-01-p5.js (unité 91, début du faṣl sal-01-02).
   v1.42 : ajout de data/lecons/sal/sal-01-p6.js (unité 95).
   v1.43 : ajout de data/lecons/sal/sal-01-p7.js (unité 98).
   v1.44 : ajout de data/lecons/sal/sal-01-p8.js (unité 101).
   v1.45 : ajout de data/lecons/sal/sal-01-p9.js (unité 104).
   v1.46 : ajout de data/lecons/sal/sal-01-p10.js (unité 107).
   v1.47 : ajout de data/lecons/sal/sal-01-p11.js (unité 110).
   v1.48 : ajout de data/lecons/sal/sal-01-p12.js (unité 113).
   v1.49 : ajout de data/lecons/sal/sal-01-p13.js (unité 115).
   v1.50 : ajout de data/plan-p2.js, suite du plan (B0 v1.5), juste après data/plan.js, et de data/lecons/sal/sal-01-p14.js (unité 117).
   v1.51 : ajout de data/lecons/sal/sal-01-p15.js (unité 120).
   v1.52 : ajout de data/lecons/sal/sal-01-p16.js (unité 123).
   v1.53 : ajout de data/lecons/sal/sal-01-p17.js (unité 126).
   v1.54 : ajout de data/lecons/sal/sal-01-p18.js (unité 129).
   v1.55 : ajout de data/lecons/sal/sal-01-p19.js (unité 133, début du faṣl sal-01-07).
   v1.56 : ajout de data/lecons/sal/sal-01-p20.js (unité 136, début du faṣl sal-01-08).
   v1.57 : ajout de data/lecons/sal/sal-01-p21.js (unité 139, début du faṣl sal-01-09).
   v1.58 : ajout de data/lecons/sal/sal-01-p22.js (unité 143, suite du faṣl sal-01-09).
   v1.59 : ajout de data/lecons/sal/sal-01-p23.js (unité 146, suite du faṣl sal-01-09 ; sal-01-p22.js figé).
   v1.60 : ajout de data/lecons/sal/sal-01-p24.js (unité 148, suite du faṣl sal-01-09 ; sal-01-p23.js figé).
   v1.61 : ajout de data/lecons/sal/sal-01-p25.js (unité 150, suite du faṣl sal-01-09 ; sal-01-p24.js figé).
   v1.62 : ajout de data/lecons/sal/sal-01-p26.js (unité 152, suite du faṣl sal-01-09 ; sal-01-p25.js figé).
   v1.63 : ajout de data/lecons/sal/sal-01-p27.js (unité 154, début du faṣl sal-01-10 ; sal-01-p26.js figé).
   v1.64 : ajout de data/lecons/sal/sal-01-p28.js (unité 156, suite du faṣl sal-01-10 ; sal-01-p27.js figé).
   v1.65 : ajout de data/lecons/sal/sal-01-p29.js (unité 159, suite du faṣl sal-01-11 ; sal-01-p28.js figé).
   v1.66 : ajout de data/lecons/sal/sal-01-p30.js (unité 161, suite du faṣl sal-01-11 ; sal-01-p29.js figé).
   v1.67 : ajout de data/lecons/sal/sal-01-p31.js (unité 164, début du faṣl sal-01-12 ; sal-01-p30.js figé).
   v1.68 : ajout de data/lecons/sal/sal-01-p32.js (unité 167, suite du faṣl sal-01-12 ; sal-01-p31.js figé).
   v1.69 : ajout de data/lecons/sal/sal-01-p33.js (unité 170, suite du faṣl sal-01-13 ; sal-01-p32.js figé).
   v1.70 : ajout de data/lecons/sal/sal-01-p34.js (unité 173, suite du faṣl sal-01-13 ; sal-01-p33.js figé).
   v1.71 : ajout de data/lecons/sal/sal-01-p35.js (unité 176, suite du faṣl sal-01-13 ; sal-01-p34.js figé).
   v1.72 : ajout de data/lecons/sal/sal-01-p36.js (unité 179, fin du faṣl sal-01-13 et synthèse ; sal-01-p35.js figé).
   v1.73 : ajout de data/lecons/sal/sal-01-p37.js (unité 183, fin du faṣl sal-01-14 et synthèse ; sal-01-p36.js figé).
   v1.74 : ajout de data/lecons/sal/sal-01-p38.js (unité 188, suite du faṣl sal-01-15 ; sal-01-p37.js figé).
   v1.75 : ajout de data/lecons/sal/sal-01-p39.js (unité 192, suite du faṣl sal-01-15 ; sal-01-p38.js figé).
   v1.76 : ajout de data/lecons/sal/sal-01-p40.js (unité 196, fin du faṣl sal-01-15 ; sal-01-p39.js figé).
   v1.77 : ajout de data/lecons/sal/sal-01-p41.js (unité 201, suite du faṣl sal-01-16 ; sal-01-p40.js figé).
   v1.78 : ajout de data/lecons/sal/sal-01-p42.js (unité 205, suite du faṣl sal-01-16 ; sal-01-p41.js figé).
   v1.79 : ajout de data/lecons/sal/sal-01-p43.js (unité 209, suite du faṣl sal-01-16 ; sal-01-p42.js figé).
   v1.80 : ajout de data/plan-p3.js, suite du plan (faṣl sal-01-17), juste après data/plan-p2.js (unité 211).
   v1.81 : ajout de data/lecons/sal/sal-01-p44.js (unité 215, fin du faṣl sal-01-17 ; sal-01-p43.js figé).
   v1.82 : ajout de data/lecons/sal/sal-01-p45.js (unité 220, suite du faṣl sal-01-18 ; sal-01-p44.js figé).
   v1.83 : ajout de data/lecons/sal/sal-01-p46.js (unité 226, suite du faṣl sal-01-19 ; sal-01-p45.js figé).
   v1.84 : ajout de data/lecons/sal/sal-01-p47.js (unité 234, faṣl sal-01-21 ; sal-01-p46.js figé).
   v1.85 : ajout de data/lecons/sal/sal-01-p48.js (unité 238, suite du faṣl sal-01-21 ; sal-01-p47.js figé).
   v1.86 : ajout de data/lecons/sal/sal-01-p49.js (unité 242, suite du faṣl sal-01-21 ; sal-01-p48.js figé).
   v1.87 : ajout de data/lecons/sal/sal-01-p50.js (unité 246).
   v1.88 : ajout de data/lecons/sal/sal-01-p51.js (unité 250, suite du faṣl sal-01-21 ; sal-01-p50.js figé).
   v1.89 : ajout de data/lecons/sal/sal-01-p52.js (unité 253, fin du faṣl sal-01-21 ; sal-01-p51.js figé).
   v1.90 : ajout de data/lecons/zak/zak-01-p1.js (unité 256, début du Kitāb al-Zakāt).
   v1.91 : ajout de data/lecons/zak/zak-01-p2.js (unité 260, suite du faṣl zak-01-01 ; zak-01-p1.js figé).
   v1.92 : ajout de data/lecons/zak/zak-01-p3.js (unité 264, fin du faṣl zak-01-01 ; zak-01-p2.js figé).
   v1.93 : ajout de data/lecons/zak/zak-01-p4.js (unité 269, suite du faṣl zak-01-02 ; zak-01-p3.js figé).
   v1.94 : ajout de data/lecons/zak/zak-01-p5.js (unité 274, suite du faṣl zak-01-03 ; zak-01-p4.js figé).
   v1.95 : ajout de data/lecons/zak/zak-01-p6.js (unité 280, faṣl zak-01-04 ; zak-01-p5.js figé).
   v1.96 : ajout de data/lecons/zak/zak-01-p7.js (unité 285, suite du faṣl zak-01-05 ; zak-01-p6.js figé).
   v1.97 : ajout de data/lecons/zak/zak-01-p8.js (unité 289, suite du faṣl zak-01-05 ; zak-01-p7.js figé).
   v1.98 : ajout de data/lecons/zak/zak-01-p9.js (unité 295, suite du faṣl zak-01-06 ; zak-01-p8.js figé).
   v1.99 : ajout de data/lecons/zak/zak-01-p10.js (unité 301, suite du faṣl zak-01-07 ; zak-01-p9.js figé).
   v1.100 : ajout de data/lecons/zak/zak-01-p11.js (unité 305, suite du faṣl zak-01-07 ; zak-01-p10.js figé).
   v1.101 : ajout de data/lecons/zak/zak-01-p12.js (unité 310, faṣl zak-01-08 ; zak-01-p11.js figé).
   v1.102 : ajout de data/plan-p4.js, suite du plan (le livre du jeûne), juste après data/plan-p3.js (unité 314).
   v1.103 : ajout de data/lecons/saw/saw-01-p1.js (unité 315, début du livre du jeûne).
   v1.104 : ajout de data/lecons/saw/saw-01-p2.js (unité 319, saw-01-02 ; saw-01-p1.js figé).
   v1.105 : ajout de data/lecons/saw/saw-01-p3.js (unité 323, saw-01-03 ; saw-01-p2.js figé).
   v1.106 : ajout de data/lecons/saw/saw-01-p4.js (unité 327, saw-01-04 ; saw-01-p3.js figé).
   v1.107 : ajout de data/lecons/saw/saw-01-p5.js (unité 331, saw-01-05 ; saw-01-p4.js figé).
   v1.108 : ajout de data/lecons/saw/saw-01-p6.js (unité 334, saw-01-06 ; saw-01-p5.js figé).
   v1.109 : ajout de data/lecons/saw/saw-01-p7.js (unité 338, saw-01-07 ; saw-01-p6.js figé).
   v1.110 : ajout de data/lecons/saw/saw-02-p1.js (unité 341, saw-02-01 ; saw-01-p7.js figé, bāb saw-01 complet).
   v1.111 : ajout de data/lecons/saw/saw-02-p2.js (unité 345, saw-02-03 ; saw-02-p1.js figé).
   v1.112 : ajout de data/plan-p5.js, suite du plan (le livre du pèlerinage), juste après data/plan-p4.js (unité 349).
   v1.113 : ajout de data/glossaire-p4.js (suite du glossaire) et de data/lecons/haj/haj-01-p1.js (unité 350).
   v1.114 : ajout de haj-01-p2.js (unité 355).
   v1.115 : ajout de haj-01-p3.js (unité 359 ; haj-01-p2.js figé).
   v1.116 : ajout de haj-01-p4.js (unité 364 ; haj-01-p3.js figé).
   v1.117 : ajout de haj-01-p5.js (unité 368 ; haj-01-p4.js figé).
   v1.118 : ajout de haj-01-p6.js (unité 372 ; haj-01-p5.js figé).
   v1.119 : ajout de haj-01-p7.js (unité 376 ; haj-01-p6.js figé).
   v1.120 : ajout de haj-01-p8.js (unité 381 ; haj-01-p7.js figé).
   v1.121 : ajout de haj-01-p9.js (unité 385 ; haj-01-p8.js figé).
   v1.122 : ajout de haj-01-p10.js (unité 390 ; haj-01-p9.js figé).
   v1.123 : ajout de haj-01-p11.js (unité 394 ; haj-01-p10.js figé).
   v1.124 : ajout de haj-01-p12.js (unité 398 ; haj-01-p11.js figé).
   v1.125 : ajout de haj-01-p13.js (unité 403 ; haj-01-p12.js figé).
   v1.126 : ajout de haj-01-p14.js (unité 407 ; haj-01-p13.js figé).
   v1.127 : ajout de haj-01-p15.js (unité 411 ; haj-01-p14.js figé).
   v1.128 : ajout de haj-01-p16.js (unité 415 ; haj-01-p15.js figé). */
App.data.manifeste([
  'data/plan.js',
  'data/plan-p2.js',
  'data/plan-p3.js',
  'data/plan-p4.js',
  'data/plan-p5.js',
  'data/glossaire.js',
  'data/glossaire-p2.js',
  'data/glossaire-p3.js',
  'data/glossaire-p4.js',
  'data/lecons/int/int-01.js',
  'data/lecons/tah/tah-01-p1.js',
  'data/lecons/tah/tah-01-p2.js',
  'data/lecons/tah/tah-01-p3.js',
  'data/lecons/tah/tah-01-p4.js',
  'data/lecons/tah/tah-01-p5.js',
  'data/lecons/tah/tah-01-p6.js',
  'data/lecons/tah/tah-01-p7.js',
  'data/lecons/tah/tah-01-p8.js',
  'data/lecons/tah/tah-01-p9.js',
  'data/lecons/tah/tah-01-p10.js',
  'data/lecons/tah/tah-01-p11.js',
  'data/lecons/tah/tah-01-p12.js',
  'data/lecons/tah/tah-01-p13.js',
  'data/lecons/tah/tah-01-p14.js',
  'data/lecons/tah/tah-01-p15.js',
  'data/lecons/tah/tah-01-p16.js',
  'data/lecons/tah/tah-01-p17.js',
  'data/lecons/tah/tah-01-p18.js',
  'data/lecons/tah/tah-01-p19.js',
  'data/lecons/tah/tah-01-p20.js',
  'data/lecons/tah/tah-01-p21.js',
  'data/lecons/tah/tah-01-p22.js',
  'data/lecons/tah/tah-01-p23.js',
  'data/lecons/tah/tah-01-p24.js',
  'data/lecons/tah/tah-01-p25.js',
  'data/lecons/tah/tah-01-p26.js',
  'data/lecons/tah/tah-01-p27.js',
  'data/lecons/tah/tah-01-p28.js',
  'data/lecons/tah/tah-01-p29.js',
  'data/lecons/tah/tah-01-p30.js',
  'data/lecons/tah/tah-01-p31.js',
  'data/lecons/tah/tah-01-p32.js',
  'data/lecons/tah/tah-01-p33.js',
  'data/lecons/tah/tah-01-p34.js',
  'data/lecons/tah/tah-01-p35.js',
  'data/lecons/tah/tah-01-p36.js',
  'data/lecons/tah/tah-01-p37.js',
  'data/lecons/sal/sal-01-p1.js',
  'data/lecons/sal/sal-01-p2.js',
  'data/lecons/sal/sal-01-p3.js',
  'data/lecons/sal/sal-01-p4.js',
  'data/lecons/sal/sal-01-p5.js',
  'data/lecons/sal/sal-01-p6.js',
  'data/lecons/sal/sal-01-p7.js',
  'data/lecons/sal/sal-01-p8.js',
  'data/lecons/sal/sal-01-p9.js',
  'data/lecons/sal/sal-01-p10.js',
  'data/lecons/sal/sal-01-p11.js',
  'data/lecons/sal/sal-01-p12.js',
  'data/lecons/sal/sal-01-p13.js',
  'data/lecons/sal/sal-01-p14.js',
  'data/lecons/sal/sal-01-p15.js',
  'data/lecons/sal/sal-01-p16.js',
  'data/lecons/sal/sal-01-p17.js',
  'data/lecons/sal/sal-01-p18.js',
  'data/lecons/sal/sal-01-p19.js',
  'data/lecons/sal/sal-01-p20.js',
  'data/lecons/sal/sal-01-p21.js',
  'data/lecons/sal/sal-01-p22.js',
  'data/lecons/sal/sal-01-p23.js',
  'data/lecons/sal/sal-01-p24.js',
  'data/lecons/sal/sal-01-p25.js',
  'data/lecons/sal/sal-01-p26.js',
  'data/lecons/sal/sal-01-p27.js',
  'data/lecons/sal/sal-01-p28.js',
  'data/lecons/sal/sal-01-p29.js',
  'data/lecons/sal/sal-01-p30.js',
  'data/lecons/sal/sal-01-p31.js',
  'data/lecons/sal/sal-01-p32.js',
  'data/lecons/sal/sal-01-p33.js',
  'data/lecons/sal/sal-01-p34.js',
  'data/lecons/sal/sal-01-p35.js',
  'data/lecons/sal/sal-01-p36.js',
  'data/lecons/sal/sal-01-p37.js',
  'data/lecons/sal/sal-01-p38.js',
  'data/lecons/sal/sal-01-p39.js',
  'data/lecons/sal/sal-01-p40.js',
  'data/lecons/sal/sal-01-p41.js',
  'data/lecons/sal/sal-01-p42.js',
  'data/lecons/sal/sal-01-p43.js',
  'data/lecons/sal/sal-01-p44.js',
  'data/lecons/sal/sal-01-p45.js',
  'data/lecons/sal/sal-01-p46.js',
  'data/lecons/sal/sal-01-p47.js',
  'data/lecons/sal/sal-01-p48.js',
  'data/lecons/sal/sal-01-p49.js',
  'data/lecons/sal/sal-01-p50.js',
  'data/lecons/sal/sal-01-p51.js',
  'data/lecons/sal/sal-01-p52.js',
  'data/lecons/zak/zak-01-p1.js',
  'data/lecons/zak/zak-01-p2.js',
  'data/lecons/zak/zak-01-p3.js',
  'data/lecons/zak/zak-01-p4.js',
  'data/lecons/zak/zak-01-p5.js',
  'data/lecons/zak/zak-01-p6.js',
  'data/lecons/zak/zak-01-p7.js',
  'data/lecons/zak/zak-01-p8.js',
  'data/lecons/zak/zak-01-p9.js',
  'data/lecons/zak/zak-01-p10.js',
  'data/lecons/zak/zak-01-p11.js',
  'data/lecons/zak/zak-01-p12.js',
  'data/lecons/saw/saw-01-p1.js',
  'data/lecons/saw/saw-01-p2.js',
  'data/lecons/saw/saw-01-p3.js',
  'data/lecons/saw/saw-01-p4.js',
  'data/lecons/saw/saw-01-p5.js',
  'data/lecons/saw/saw-01-p6.js',
  'data/lecons/saw/saw-01-p7.js',
  'data/lecons/saw/saw-02-p1.js',
  'data/lecons/saw/saw-02-p2.js',
  'data/lecons/haj/haj-01-p1.js',
  'data/lecons/haj/haj-01-p2.js',
  'data/lecons/haj/haj-01-p3.js',
  'data/lecons/haj/haj-01-p4.js',
  'data/lecons/haj/haj-01-p5.js',
  'data/lecons/haj/haj-01-p6.js',
  'data/lecons/haj/haj-01-p7.js',
  'data/lecons/haj/haj-01-p8.js',
  'data/lecons/haj/haj-01-p9.js',
  'data/lecons/haj/haj-01-p10.js',
  'data/lecons/haj/haj-01-p11.js',
  'data/lecons/haj/haj-01-p12.js',
  'data/lecons/haj/haj-01-p13.js',
  'data/lecons/haj/haj-01-p14.js',
  'data/lecons/haj/haj-01-p15.js',
  'data/lecons/haj/haj-01-p16.js'
]);
