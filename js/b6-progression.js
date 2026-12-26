/* Bloc B6 — Progression — v1.4 — dépendances : B0 Socle v1.0, B1 Routeur v1.0 (route « progression »), B3 Fiche v1.0 (fiche:affichee), B5 Quiz v1.0 (quiz:termine) — événements émis : vue:activer (vue « progression »), progression:maj — événements écoutés : app:pret, route:change, fiche:affichee, quiz:termine (et l'événement « storage » du navigateur) */

/*
 * Suivi personnel, enregistré uniquement dans le navigateur (localStorage, clé « mawahib.progression.v1 ») :
 *   - fiches consultées (une fiche est comptée dès qu'elle a été affichée) ;
 *   - quiz : meilleur score, dernier score, nombre de tentatives.
 * Toute lecture / écriture du stockage est protégée par try/catch. Si le stockage est indisponible
 * (navigation privée, blocage), la progression est gardée en mémoire le temps de la visite et un message le dit.
 * Vue « progression » (#/progression) : résumé, reprise, détail par faṣl, effacement avec confirmation.
 * Lien « Progression x/N » dans la zone d'outils de l'en-tête.
 * v1.1 (2026-12-06, demande de l'utilisateur) : bouton « Reprendre » dans la même zone, juste avant « Progression » :
 *   il mène à la dernière fiche consultée (date « derniere » du stockage). Masqué tant qu'aucune fiche n'a été
 *   consultée, et pendant l'affichage de cette fiche elle-même. Icône seule sur petit écran.
 * v1.2 (2026-12-20, demande de l'utilisateur) :
 *   - événement « progression:maj { quizReussis } » (contrat v1.19) : liste des fiches dont le meilleur score
 *     est un sans-faute ; émis à « app:pret », puis après chaque quiz terminé, effacement, réinitialisation
 *     d'un faṣl ou modification dans un autre onglet. B2 s'en sert pour afficher ces fiches en vert ;
 *   - (bouton « Réinitialiser ce faṣl… » : remplacé en v1.3).
 * v1.3 (2026-12-20, demande de l'utilisateur) : la réinitialisation se fait par livre (kitāb) et non plus par faṣl.
 *   Le détail est regroupé par livre ; chaque titre « Le livre de … » porte un bouton discret (icône corbeille),
 *   avec confirmation en deux temps : il efface les fiches consultées et les scores de quiz de toutes les fiches
 *   du livre (synthèses comprises). Le bouton par faṣl de la v1.2 est retiré. Les titres de faṣl ne répètent
 *   plus le titre du livre.
 * v1.4 (2026-12-26, demande de l'utilisateur) : menus déroulants dans le détail. Tout est replié à l'arrivée :
 *   un clic sur le titre d'un livre montre ses fuṣūl, un clic sur un faṣl montre ses fiches. La corbeille reste
 *   à côté du titre du livre, hors de la zone cliquable du menu. Les menus ouverts le restent pendant la visite
 *   (retour depuis une fiche, réinitialisation) ; rien n'est ajouté au stockage. Le contenu d'un menu n'est
 *   construit qu'à sa première ouverture. Dans un livre à un seul bāb, le titre du bāb n'est plus répété.
 */

(function () {
  'use strict';

  var CLE = 'mawahib.progression.v1';
  var etat = vierge();
  var stockageOk = true;
  var donneesCorrompues = false;
  var vueEl, lienEl, compteurEl, repriseEl;
  var leconAffichee = null;
  var routeActive = false;
  var confirmation = false;
  var confirmationLivre = null;  /* identifiant du kitāb dont la réinitialisation attend confirmation (v1.3) */
  var ouverts = {};               /* menus déroulants ouverts, pendant la visite seulement (v1.4) */
  var pret = false;               /* app:pret reçu : les émissions vers les autres blocs sont permises (v1.2) */

  /* ----------------------------------------------------------------------
     Utilitaires
     ---------------------------------------------------------------------- */

  function el(tag, attrs, enfants) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === 'class') n.className = v;
        else if (k === 'text') n.textContent = v;
        else n.setAttribute(k, v === true ? '' : v);
      });
    }
    (enfants || []).forEach(function (e) {
      if (e === null || e === undefined || e === false) return;
      n.appendChild(typeof e === 'string' ? document.createTextNode(e) : e);
    });
    return n;
  }

  function texte(v) { return typeof v === 'string' && v.trim() !== '' ? v : null; }
  function pluriel(n, s, p) { return n + ' ' + (n > 1 ? p : s); }
  function lienLecon(id) { return '#/lecon/' + encodeURIComponent(id); }
  function maintenant() { return Date.now(); }
  function pourcent(a, b) { return b ? Math.round((a / b) * 100) : 0; }

  function dateCourte(ts) {
    try { return new Date(ts).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }); }
    catch (e) { return ''; }
  }

  /* ----------------------------------------------------------------------
     Stockage
     ---------------------------------------------------------------------- */

  function vierge() { return { version: 1, fiches: {}, quiz: {} }; }

  function estObjet(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }

  function nettoyer(brut) {
    var e = vierge();
    if (!estObjet(brut) || brut.version !== 1) return null;
    if (estObjet(brut.fiches)) {
      Object.keys(brut.fiches).forEach(function (id) {
        var f = brut.fiches[id];
        if (estObjet(f) && Number.isFinite(f.premiere) && Number.isFinite(f.derniere)) {
          e.fiches[id] = { premiere: f.premiere, derniere: f.derniere, vues: Number.isInteger(f.vues) && f.vues > 0 ? f.vues : 1 };
        }
      });
    }
    if (estObjet(brut.quiz)) {
      Object.keys(brut.quiz).forEach(function (id) {
        var q = brut.quiz[id];
        var ok = function (s) { return estObjet(s) && Number.isInteger(s.score) && Number.isInteger(s.total) && s.total > 0 && s.score >= 0 && s.score <= s.total; };
        if (estObjet(q) && ok(q.meilleur) && ok(q.dernier)) {
          e.quiz[id] = {
            meilleur: { score: q.meilleur.score, total: q.meilleur.total },
            dernier: { score: q.dernier.score, total: q.dernier.total, date: Number.isFinite(q.dernier.date) ? q.dernier.date : 0 },
            tentatives: Number.isInteger(q.tentatives) && q.tentatives > 0 ? q.tentatives : 1
          };
        }
      });
    }
    return e;
  }

  function charger() {
    donneesCorrompues = false;
    var brut;
    try {
      brut = window.localStorage.getItem(CLE);
      stockageOk = true;
    } catch (e) {
      stockageOk = false;
      return;
    }
    if (brut === null) { etat = vierge(); return; }
    try {
      var lu = nettoyer(JSON.parse(brut));
      if (lu) etat = lu;
      else { etat = vierge(); donneesCorrompues = true; }
    } catch (e) {
      etat = vierge();
      donneesCorrompues = true;
    }
  }

  function enregistrer() {
    if (!stockageOk) return;
    try {
      window.localStorage.setItem(CLE, JSON.stringify(etat));
    } catch (e) {
      stockageOk = false;
      console.warn('[B6] Écriture impossible dans le stockage du navigateur : la progression est gardée en mémoire pour cette visite.', e);
    }
  }

  function effacer() {
    etat = vierge();
    donneesCorrompues = false;
    if (stockageOk) {
      try { window.localStorage.removeItem(CLE); }
      catch (e) { stockageOk = false; }
    }
  }

  /* Réinitialisation d'un livre (v1.3) : fiches consultées et scores de quiz de ses fiches */
  function reinitialiserFiches(fiches) {
    (fiches || []).forEach(function (f) {
      delete etat.fiches[f.id];
      delete etat.quiz[f.id];
    });
    enregistrer();
  }

  /* ----------------------------------------------------------------------
     Annonce aux autres blocs (v1.2)
     ---------------------------------------------------------------------- */

  /* Fiches publiées dont le meilleur score est un sans-faute */
  function quizReussis() {
    return Object.keys(etat.quiz).filter(function (id) {
      var m = etat.quiz[id].meilleur;
      return m.total > 0 && m.score === m.total && App.data.fiche(id);
    });
  }

  function signaler() {
    if (!pret) return;
    App.bus.emit('progression:maj', Object.freeze({ quizReussis: Object.freeze(quizReussis()) }));
  }

  /* ----------------------------------------------------------------------
     Enregistrement des événements
     ---------------------------------------------------------------------- */

  function noterLecture(id) {
    if (!texte(id)) return;
    var t = maintenant();
    var f = etat.fiches[id];
    if (f) { f.derniere = t; f.vues += 1; }
    else etat.fiches[id] = { premiere: t, derniere: t, vues: 1 };
    enregistrer();
    majLien();
  }

  function noterQuiz(d) {
    if (!d || !texte(d.id) || !Number.isInteger(d.score) || !Number.isInteger(d.total) || d.total <= 0) return;
    var q = etat.quiz[d.id];
    var nouveau = { score: d.score, total: d.total, date: maintenant() };
    if (!q) {
      etat.quiz[d.id] = { meilleur: { score: d.score, total: d.total }, dernier: nouveau, tentatives: 1 };
    } else {
      q.dernier = nouveau;
      q.tentatives += 1;
      if (d.score / d.total > q.meilleur.score / q.meilleur.total) q.meilleur = { score: d.score, total: d.total };
    }
    enregistrer();
    majLien();
    signaler();
  }

  /* ----------------------------------------------------------------------
     Calculs
     ---------------------------------------------------------------------- */

  function bilan() {
    var masail = App.data.fiches({ type: 'masala' });
    var avecQuiz = App.data.fiches().filter(function (f) { return Array.isArray(f.quiz) && f.quiz.length; });
    var lues = masail.filter(function (f) { return etat.fiches[f.id]; });
    var quizFaits = avecQuiz.filter(function (f) { return etat.quiz[f.id]; });
    var moyenne = quizFaits.length
      ? Math.round(quizFaits.reduce(function (s, f) { var m = etat.quiz[f.id].meilleur; return s + m.score / m.total; }, 0) / quizFaits.length * 100)
      : null;
    return { masail: masail, lues: lues, avecQuiz: avecQuiz, quizFaits: quizFaits, moyenne: moyenne };
  }

  function derniereConsultee() {
    var ids = Object.keys(etat.fiches).filter(function (id) { return App.data.fiche(id); });
    if (!ids.length) return null;
    ids.sort(function (a, b) { return etat.fiches[b].derniere - etat.fiches[a].derniere; });
    return App.data.fiche(ids[0]);
  }

  function prochaineNonLue() {
    return App.data.fiches({ type: 'masala' }).find(function (f) { return !etat.fiches[f.id]; }) || null;
  }

  /* ----------------------------------------------------------------------
     Lien de l'en-tête
     ---------------------------------------------------------------------- */

  function titreFiche(f) {
    var t = texte(f.titre) || f.id;
    return f.type === 'synthese' ? 'Synthèse : ' + t : t;
  }

  function majReprise() {
    if (!repriseEl) return;
    var der = derniereConsultee();
    if (!der || der.id === leconAffichee) {
      repriseEl.hidden = true;
      return;
    }
    repriseEl.hidden = false;
    repriseEl.setAttribute('href', lienLecon(der.id));
    repriseEl.setAttribute('title', 'Reprendre : ' + titreFiche(der));
    repriseEl.setAttribute('aria-label', 'Reprendre la dernière fiche consultée : ' + titreFiche(der));
  }

  function majLien() {
    majReprise();
    if (!compteurEl) return;
    var total = App.data.fiches({ type: 'masala' }).length;
    var lues = App.data.fiches({ type: 'masala' }).filter(function (f) { return etat.fiches[f.id]; }).length;
    compteurEl.textContent = total ? lues + '/' + total : '';
    compteurEl.hidden = !total;
    lienEl.setAttribute('aria-label', total ? 'Ma progression : ' + lues + ' fiche(s) consultée(s) sur ' + total : 'Ma progression');
  }

  /* ----------------------------------------------------------------------
     Vue « progression »
     ---------------------------------------------------------------------- */

  function trouver(noeuds, id) {
    return (Array.isArray(noeuds) ? noeuds : []).find(function (n) { return n && n.id === id; }) || null;
  }

  function titreLivre(f) {
    var plan = App.data.plan();
    var k = plan ? trouver(plan.kutub, f.kitab) : null;
    return k && texte(k.titre) ? k.titre : f.kitab;
  }

  /* Titre d'un faṣl sans le titre du livre, affiché au-dessus (v1.3) */
  function titreFasl(f) {
    var plan = App.data.plan();
    var k = plan ? trouver(plan.kutub, f.kitab) : null;
    var b = k ? trouver(k.abwab, f.kitab + '-' + f.bab) : null;
    var s = b ? trouver(b.fusul, f.kitab + '-' + f.bab + '-' + f.fasl) : null;
    var fasl = s && texte(s.titre) ? s.titre : 'Faṣl ' + f.fasl;
    /* Livre à un seul bāb : son titre n'est pas répété devant chaque faṣl (v1.4, même règle que B2) */
    if (k && Array.isArray(k.abwab) && k.abwab.length === 1) return fasl;
    return (b && texte(b.titre) ? b.titre : 'Bāb ' + f.bab) + ' › ' + fasl;
  }

  function carte(label, valeur, detail, ratio) {
    return el('div', { class: 'b6-carte' }, [
      el('p', { class: 'b6-carte-label', text: label }),
      el('p', { class: 'b6-carte-valeur', text: valeur }),
      ratio !== null && ratio !== undefined ? el('div', { class: 'b6-barre', role: 'presentation' }, [
        el('div', { class: 'b6-barre-plein', style: 'width:' + Math.max(0, Math.min(100, ratio)) + '%' })
      ]) : null,
      detail ? el('p', { class: 'b6-carte-detail', text: detail }) : null
    ]);
  }

  function scoreTexte(s) { return s.score + '/' + s.total; }

  function rendre() {
    vueEl.textContent = '';
    var b = bilan();

    vueEl.appendChild(el('header', { class: 'b6-entete' }, [
      el('h1', { class: 'b6-titre', id: 'b6-titre', tabindex: '-1', text: 'Ma progression' }),
      el('p', { class: 'b6-intro', text: 'Enregistrée uniquement dans ce navigateur, sur cet appareil. Elle n\'est envoyée nulle part.' })
    ]));

    if (!stockageOk) {
      vueEl.appendChild(el('p', { class: 'b6-message b6-message--alerte', text:
        'Le navigateur n\'autorise pas l\'enregistrement (navigation privée ou stockage bloqué). Votre progression est conservée pendant cette visite seulement.' }));
    }
    if (donneesCorrompues) {
      vueEl.appendChild(el('p', { class: 'b6-message b6-message--alerte', text:
        'Les données de progression enregistrées étaient illisibles : elles ont été ignorées.' }));
    }

    if (!b.masail.length) {
      vueEl.appendChild(el('p', { class: 'b6-vide', text: 'Aucune leçon n\'est encore publiée : votre progression s\'affichera ici.' }));
      return;
    }

    /* Résumé */
    vueEl.appendChild(el('div', { class: 'b6-cartes' }, [
      carte('Fiches consultées', b.lues.length + ' / ' + b.masail.length, pourcent(b.lues.length, b.masail.length) + ' % du cours publié', pourcent(b.lues.length, b.masail.length)),
      carte('Quiz terminés', b.quizFaits.length + ' / ' + b.avecQuiz.length, null, pourcent(b.quizFaits.length, b.avecQuiz.length)),
      carte('Score moyen', b.moyenne === null ? '—' : b.moyenne + ' %', b.moyenne === null ? 'Aucun quiz terminé' : 'Moyenne de vos meilleurs scores', null)
    ]));

    /* Reprendre */
    var der = derniereConsultee(), proch = prochaineNonLue();
    var reprise = [];
    if (der) reprise.push(el('a', { class: 'b6-reprise-lien', href: lienLecon(der.id) }, [
      el('span', { class: 'b6-reprise-sens', text: 'Dernière fiche consultée — ' + dateCourte(etat.fiches[der.id].derniere) }),
      el('span', { class: 'b6-reprise-titre', text: der.type === 'synthese' ? 'Synthèse : ' + (texte(der.titre) || der.id) : (texte(der.titre) || der.id) })
    ]));
    if (proch) reprise.push(el('a', { class: 'b6-reprise-lien', href: lienLecon(proch.id) }, [
      el('span', { class: 'b6-reprise-sens', text: 'Prochaine fiche non consultée' }),
      el('span', { class: 'b6-reprise-titre', text: texte(proch.titre) || proch.id })
    ]));
    if (!proch && b.masail.length) reprise.push(el('p', { class: 'b6-message', text: 'Vous avez consulté toutes les fiches publiées.' }));
    if (reprise.length) vueEl.appendChild(el('section', { class: 'b6-section' }, [
      el('h2', { class: 'b6-h2', text: 'Reprendre' }),
      el('div', { class: 'b6-reprise' }, reprise)
    ]));

    /* Détail par livre, puis par faṣl (v1.3) */
    var livres = [], indexL = {}, index = {};
    App.data.fiches().forEach(function (f) {
      if (!indexL[f.kitab]) { indexL[f.kitab] = { id: f.kitab, titre: titreLivre(f), fiches: [], groupes: [] }; livres.push(indexL[f.kitab]); }
      var livre = indexL[f.kitab];
      livre.fiches.push(f);
      var cle = f.kitab + '-' + f.bab + '-' + f.fasl;
      if (!index[cle]) { index[cle] = { cle: cle, titre: titreFasl(f), fiches: [] }; livre.groupes.push(index[cle]); }
      index[cle].fiches.push(f);
    });

    var detail = el('section', { class: 'b6-section' }, [el('h2', { class: 'b6-h2', text: 'Détail par livre et par faṣl' }),
      el('p', { class: 'b6-muet b6-detail-aide', text: 'Cliquez sur un livre, puis sur un chapitre, pour voir ses fiches.' })]);
    livres.forEach(function (livre) { detail.appendChild(blocLivre(livre)); });
    vueEl.appendChild(detail);

    /* Effacement */
    var zone = el('section', { class: 'b6-section b6-effacement' }, [el('h2', { class: 'b6-h2', text: 'Effacer ma progression' })]);
    if (!confirmation) {
      zone.appendChild(el('p', { class: 'b6-muet', text: 'Supprime les fiches consultées et les scores enregistrés dans ce navigateur.' }));
      var bouton = el('button', { class: 'b6-bouton b6-bouton--secondaire', type: 'button', text: 'Effacer ma progression…' });
      bouton.addEventListener('click', function () { confirmation = true; confirmationLivre = null; rendre(); focaliser('.b6-effacement .b6-bouton--danger'); });
      zone.appendChild(bouton);
    } else {
      zone.appendChild(el('p', { class: 'b6-message b6-message--alerte', text: 'Confirmez-vous l\'effacement ? Cette action est définitive.' }));
      var oui = el('button', { class: 'b6-bouton b6-bouton--danger', type: 'button', text: 'Oui, tout effacer' });
      var non = el('button', { class: 'b6-bouton b6-bouton--secondaire', type: 'button', text: 'Annuler' });
      oui.addEventListener('click', function () { effacer(); confirmation = false; majLien(); signaler(); rendre(); focaliser('#b6-titre'); });
      non.addEventListener('click', function () { confirmation = false; rendre(); focaliser('.b6-effacement .b6-bouton--secondaire'); });
      zone.appendChild(el('div', { class: 'b6-boutons' }, [oui, non]));
    }
    vueEl.appendChild(zone);
  }

  /* Icône corbeille (v1.3) */
  function iconeCorbeille() {
    var svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 24 24');
    svg.setAttribute('width', '16');
    svg.setAttribute('height', '16');
    svg.setAttribute('aria-hidden', 'true');
    svg.setAttribute('focusable', 'false');
    var trace = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    trace.setAttribute('d', 'M4 7h16M10 11v6M14 11v6M5 7l1 13h12l1-13M9 7V4h6v3');
    trace.setAttribute('fill', 'none');
    trace.setAttribute('stroke', 'currentColor');
    trace.setAttribute('stroke-width', '2');
    trace.setAttribute('stroke-linecap', 'round');
    trace.setAttribute('stroke-linejoin', 'round');
    svg.appendChild(trace);
    return svg;
  }

  /* ----------------------------------------------------------------------
     Menus déroulants (v1.4)
     ---------------------------------------------------------------------- */

  function compteLecture(fiches) {
    var masail = fiches.filter(function (f) { return f.type !== 'synthese'; });
    if (!masail.length) return null;
    var lues = masail.filter(function (f) { return etat.fiches[f.id]; }).length;
    return el('span', { class: 'b6-groupe-compte', title: lues + ' fiche(s) consultée(s) sur ' + masail.length, text: lues + '/' + masail.length });
  }

  /* Bouton de menu et zone qu'il ouvre ; « remplir(corps) » est appelé à la première ouverture seulement */
  function menu(cle, nom, compte, remplir) {
    var corps = el('div', { class: 'b6-menu-corps', id: 'b6-corps-' + cle });
    var bouton = el('button', { class: 'b6-menu', type: 'button', 'aria-controls': corps.id }, [
      el('span', { class: 'b6-menu-nom', text: nom }), compte
    ]);
    var rempli = false;
    function appliquer() {
      var ouvert = ouverts[cle] === true;
      if (ouvert && !rempli) { remplir(corps); rempli = true; }
      corps.hidden = !ouvert;
      bouton.setAttribute('aria-expanded', ouvert ? 'true' : 'false');
    }
    bouton.addEventListener('click', function () {
      if (ouverts[cle]) delete ouverts[cle]; else ouverts[cle] = true;
      appliquer();
    });
    appliquer();
    return { bouton: bouton, corps: corps };
  }

  function ligneFiche(f) {
    var lu = etat.fiches[f.id];
    var q = etat.quiz[f.id];
    var aQuiz = Array.isArray(f.quiz) && f.quiz.length;
    return el('tr', { class: lu ? 'b6-ligne--lue' : null }, [
      el('td', { class: 'b6-col-fiche' }, [el('a', { href: lienLecon(f.id), text: f.type === 'synthese' ? 'Synthèse du faṣl' : (texte(f.titre) || f.id) })]),
      el('td', { class: 'b6-col-etat' }, [lu
        ? el('span', { class: 'b6-pastille b6-pastille--ok', text: 'Consultée' })
        : el('span', { class: 'b6-pastille', text: 'Non consultée' })]),
      el('td', { class: 'b6-col-score' }, [!aQuiz ? el('span', { class: 'b6-muet', text: 'Pas de quiz' })
        : q ? el('span', null, [
            el('strong', { text: scoreTexte(q.meilleur) }),
            el('span', { class: 'b6-muet', text: ' meilleur · ' + scoreTexte(q.dernier) + ' dernier · ' + pluriel(q.tentatives, 'tentative', 'tentatives') })
          ])
        : el('span', { class: 'b6-muet', text: 'Quiz non fait' })])
    ]);
  }

  /* Faṣl : titre déroulant, puis tableau de ses fiches */
  function blocFasl(g) {
    var m = menu(g.cle, g.titre, compteLecture(g.fiches), function (corps) {
      corps.appendChild(el('div', { class: 'b6-defilement' }, [
        el('table', { class: 'b6-table' }, [
          el('thead', null, [el('tr', null, [
            el('th', { scope: 'col', text: 'Fiche' }),
            el('th', { scope: 'col', text: 'Lecture' }),
            el('th', { scope: 'col', text: 'Quiz' })
          ])]),
          el('tbody', null, g.fiches.map(ligneFiche))
        ])
      ]));
    });
    return el('div', { class: 'b6-groupe' }, [el('h4', { class: 'b6-h3' }, [m.bouton]), m.corps]);
  }

  /* Livre : titre déroulant et corbeille (confirmation en deux temps, v1.3), puis ses fuṣūl */
  function blocLivre(livre) {
    var aDesDonnees = livre.fiches.some(function (f) { return etat.fiches[f.id] || etat.quiz[f.id]; });
    var sel = '[data-livre="' + livre.id + '"]';
    var bloc = el('div', { class: 'b6-livre', 'data-livre': livre.id });
    var m = menu(livre.id, livre.titre, compteLecture(livre.fiches), function (corps) {
      livre.groupes.forEach(function (g) { corps.appendChild(blocFasl(g)); });
    });
    var corbeille = el('button', {
      class: 'b6-corbeille', type: 'button',
      'aria-label': aDesDonnees ? 'Réinitialiser la progression : ' + livre.titre : 'Rien à réinitialiser : ' + livre.titre,
      title: aDesDonnees ? 'Réinitialiser la progression de ce livre' : 'Rien à réinitialiser dans ce livre',
      disabled: !aDesDonnees,
      'aria-expanded': confirmationLivre === livre.id ? 'true' : 'false'
    }, [iconeCorbeille()]);
    corbeille.addEventListener('click', function () {
      confirmationLivre = livre.id; confirmation = false; rendre();
      focaliser(sel + ' .b6-bouton--danger');
    });
    bloc.appendChild(el('div', { class: 'b6-livre-entete' }, [el('h3', { class: 'b6-livre-titre' }, [m.bouton]), corbeille]));
    if (confirmationLivre === livre.id && aDesDonnees) {
      var oui = el('button', { class: 'b6-bouton b6-bouton--danger', type: 'button', text: 'Oui, réinitialiser ce livre' });
      var non = el('button', { class: 'b6-bouton b6-bouton--secondaire', type: 'button', text: 'Annuler' });
      oui.addEventListener('click', function () {
        reinitialiserFiches(livre.fiches); confirmationLivre = null; majLien(); signaler(); rendre();
        focaliser(sel + ' .b6-livre-titre .b6-menu');
      });
      non.addEventListener('click', function () {
        confirmationLivre = null; rendre();
        focaliser(sel + ' .b6-corbeille');
      });
      bloc.appendChild(el('div', { class: 'b6-livre-confirmation' }, [
        el('p', { class: 'b6-message b6-message--alerte', text:
          'Réinitialiser « ' + livre.titre + ' » ? Toutes ses fiches redeviennent « non consultées » et tous ses scores de quiz sont effacés. Cette action est définitive.' }),
        el('div', { class: 'b6-boutons' }, [oui, non])
      ]));
    }
    bloc.appendChild(m.corps);
    return bloc;
  }

  function focaliser(sel) {
    var n = vueEl.querySelector(sel);
    if (n) { try { n.focus({ preventScroll: true }); } catch (e) { n.focus(); } }
  }

  /* ----------------------------------------------------------------------
     Initialisation
     ---------------------------------------------------------------------- */

  App.blocks.Progression = {
    init: function () {
      charger();

      vueEl = App.vue('b6', 'progression');
      vueEl.classList.add('b6-vue');

      var emplacement = App.emplacement('b6', 'outils');
      emplacement.classList.add('b6-outils');

      /* Bouton « Reprendre » (v1.1) */
      var iconeR = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      iconeR.setAttribute('viewBox', '0 0 24 24');
      iconeR.setAttribute('width', '16');
      iconeR.setAttribute('height', '16');
      iconeR.setAttribute('aria-hidden', 'true');
      iconeR.setAttribute('focusable', 'false');
      iconeR.setAttribute('class', 'b6-lien-icone');
      var traceR = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      traceR.setAttribute('d', 'M6 3h12v18l-6-4.5L6 21z');
      traceR.setAttribute('fill', 'none');
      traceR.setAttribute('stroke', 'currentColor');
      traceR.setAttribute('stroke-width', '2');
      traceR.setAttribute('stroke-linejoin', 'round');
      iconeR.appendChild(traceR);
      repriseEl = el('a', { class: 'b6-lien-outil b6-reprise-outil', href: '#/progression', hidden: true }, [
        iconeR, el('span', { class: 'b6-lien-texte', text: 'Reprendre' })
      ]);
      emplacement.appendChild(repriseEl);

      compteurEl = el('span', { class: 'b6-lien-compte', hidden: true });
      var icone = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      icone.setAttribute('viewBox', '0 0 24 24');
      icone.setAttribute('width', '16');
      icone.setAttribute('height', '16');
      icone.setAttribute('aria-hidden', 'true');
      icone.setAttribute('focusable', 'false');
      icone.setAttribute('class', 'b6-lien-icone');
      var trace = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      trace.setAttribute('d', 'M4 20V10M10 20V4M16 20v-7M22 20H2');
      trace.setAttribute('fill', 'none');
      trace.setAttribute('stroke', 'currentColor');
      trace.setAttribute('stroke-width', '2');
      trace.setAttribute('stroke-linecap', 'round');
      icone.appendChild(trace);
      lienEl = el('a', { class: 'b6-lien-outil', href: '#/progression' }, [
        icone, el('span', { class: 'b6-lien-texte', text: 'Progression' }), compteurEl
      ]);
      emplacement.appendChild(lienEl);
      majLien();

      App.bus.on('app:pret', function () { pret = true; signaler(); });
      App.bus.on('fiche:affichee', function (d) { if (d) noterLecture(d.id); });
      App.bus.on('quiz:termine', noterQuiz);

      App.bus.on('route:change', function (r) {
        leconAffichee = r && r.nom === 'lecon' && r.params ? r.params.id : null;
        majReprise();
        routeActive = !!(r && r.nom === 'progression');
        if (routeActive) lienEl.setAttribute('aria-current', 'page'); else lienEl.removeAttribute('aria-current');
        if (routeActive) {
          confirmation = false;
          confirmationLivre = null;
          rendre();
          App.bus.emit('vue:activer', { vue: 'progression' });
          focaliser('#b6-titre');
        }
      });

      /* Progression modifiée dans un autre onglet */
      window.addEventListener('storage', function (ev) {
        if (ev.key !== CLE && ev.key !== null) return;
        charger();
        majLien();
        signaler();
        if (routeActive) rendre();
      });
    }
  };
})();
