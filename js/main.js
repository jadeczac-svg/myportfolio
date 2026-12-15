/* ==========================================================
   ⚙️  Ce fichier construit la page à partir de data/contenu.js
   Pas besoin de le modifier pour mettre à jour ton contenu.
   ========================================================== */
(function () {
  "use strict";
  var C = (typeof CONTENU !== "undefined") ? CONTENU : null;
  if (!C) { document.body.textContent = "Fichier data/contenu.js introuvable."; return; }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, txt) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (txt !== undefined) e.textContent = txt;
    return e;
  }
  function lienSur(url) {
    url = (url || "").trim();
    if (/^www\./i.test(url)) url = "https://" + url;   // « www.… » sans https
    return /^https?:\/\//i.test(url) ? url : "#";
  }
  function fichierSur(url) { return /^[\w\-./ %]+$/.test(url) && url.indexOf("..") === -1 ? url : "#"; }

  /* ----- Référencement ----- */
  document.title = C.siteTitre || C.nom;
  function meta(sel, val) { var m = document.querySelector(sel); if (m && val) m.setAttribute("content", val); }
  meta('meta[name="description"]', C.siteDescription);
  meta('meta[property="og:title"]', C.siteTitre || C.nom);
  meta('meta[property="og:description"]', C.siteDescription);
  meta('meta[property="og:image"]', C.photo);

  /* ----- Logo (initiales) ----- */
  var ini = C.initiales || (C.nom || "").split(/\s+/).map(function (m) { return m.charAt(0); }).join("").toUpperCase().slice(0, 3);
  $("logo").textContent = ini;

  /* ----- Bandeau défilant ----- */
  var mots = C.motsCles || [];
  if (mots.length) {
    var piste = $("ticker-piste");
    for (var k = 0; k < 2; k++) {
      for (var rep = 0; rep < 3; rep++) {
        mots.forEach(function (m) { piste.appendChild(el("span", "", m + " ◆")); });
      }
    }
  } else { $("ticker").hidden = true; }

  /* ----- Bandeau d'annonce ----- */
  if (C.annonce) { var an = $("annonce"); an.textContent = C.annonce; an.hidden = false; }

  /* ----- Hero ----- */
  $("dateline").textContent = C.dateline || "";
  $("dateline").hidden = !C.dateline;
  $("nom").textContent = C.nom;
  $("accroche").textContent = C.accroche || "";
  $("accroche").hidden = !C.accroche;
  $("poste").textContent = C.structure ? C.poste + " · " + C.structure : C.poste;

  var photo = $("photo");
  photo.alt = C.photoDescription || ("Portrait de " + C.nom);
  photo.src = C.photo || "images/placeholder.svg";
  photo.onerror = function () { photo.onerror = null; photo.src = "images/placeholder.svg"; };
  $("legende").textContent = C.legendePhoto || "";
  $("legende").hidden = !C.legendePhoto;

  if (C.cv) { var cv = $("btn-cv"); cv.href = fichierSur(C.cv); cv.hidden = false; }

  /* ----- Présentation ----- */
  var ap = C.apropos || {};
  $("titre-apropos").textContent = ap.titre || "Présentation";
  var r = $("resume");
  (ap.resume || []).forEach(function (p) { r.appendChild(el("p", "", p)); });

  /* ----- Parcours ----- */
  var pc = C.parcours || {};
  var aParcours = !!(pc.items && pc.items.length);
  if (aParcours) {
    $("parcours").hidden = false;
    $("titre-parcours").textContent = pc.titre || "Parcours";
    var ol = $("liste-parcours");
    pc.items.forEach(function (x) {
      var li = el("li");
      li.appendChild(el("span", "exp-periode", x.periode || ""));
      li.appendChild(el("span", "exp-poste", x.poste || ""));
      if (x.lieu) li.appendChild(el("span", "exp-lieu", x.lieu));
      if (x.description) li.appendChild(el("span", "exp-desc", x.description));
      ol.appendChild(li);
    });
  }

  /* ----- Rubriques de productions ----- */
  var RUBRIQUES = [
    { cle: "ecrit",         classe: "r-ecrit",   badge: "Article",       icone: "✎", verbe: "Lire",     stat: "Articles publiés" },
    { cle: "video",         classe: "r-video",   badge: "Vidéo",         icone: "▶", verbe: "Regarder", stat: "Vidéos web" },
    { cle: "universitaire", classe: "r-univ",    badge: "Recherche",     icone: "§", verbe: "Lire",     stat: "Travaux universitaires" },
    { cle: "podcast",       classe: "r-podcast", badge: "Podcast",       icone: "♪", verbe: "Écouter",  stat: "Épisodes de podcast" },
    { cle: "documentaire",  classe: "r-doc",     badge: "Documentaire",  icone: "▶", verbe: "Regarder", stat: "Documentaires" }
];

  var mois = ["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
  function horodatage(p) {
    var t = p.date ? new Date(p.date).getTime() : NaN;
    return isNaN(t) ? null : t;
  }
  function dateFr(s) {
    var dt = new Date(s);
    return dt.getDate() + " " + mois[dt.getMonth()] + " " + dt.getFullYear();
  }
  function estExemple(p) { return /^\s*à remplacer/i.test(p.titre || ""); }

  var observer = ("IntersectionObserver" in window)
    ? new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add("visible"); observer.unobserve(en.target); }
        });
      }, { threshold: 0.08 })
    : null;

  var entreesMenu = [{ id: "presentation", txt: "Présentation" }];
  if (aParcours) entreesMenu.push({ id: "parcours", txt: pc.titre || "Parcours" });

  var rub = $("rubriques");
  var premiereRubrique = null;
  var numero = aParcours ? 3 : 2;
  var stats = $("stats");

  RUBRIQUES.forEach(function (R) {
    var cfg = C[R.cle];
    if (!cfg || !cfg.items || !cfg.items.length) return;

    var idSection = "rubrique-" + R.cle;
    if (!premiereRubrique) premiereRubrique = idSection;
    entreesMenu.push({ id: idSection, txt: cfg.menu || cfg.titre });

    /* chiffres clés (les exemples « À remplacer » ne comptent pas) */
    var vrais = cfg.items.filter(function (p) { return !estExemple(p); }).length;
    if (vrais > 0) {
      var s = el("li");
      s.appendChild(el("strong", "", String(vrais)));
      s.appendChild(el("span", "", R.stat));
      stats.appendChild(s);
    }

    var sec = el("section", "section prod " + R.classe);
    sec.id = idSection;
    var tete = el("header", "section-tete");
    tete.appendChild(el("span", "num", (numero < 10 ? "0" : "") + numero + " ◆"));
    tete.appendChild(el("h2", "", cfg.titre));
    numero++;
    sec.appendChild(tete);
    if (cfg.intro) sec.appendChild(el("p", "intro", cfg.intro));
    sec.appendChild(el("p", "compteur", cfg.items.length + (cfg.items.length > 1 ? " productions" : " production")));

    var grille = el("ol", "grille");
    sec.appendChild(grille);

    var liste = cfg.items.slice().sort(function (a, b) {
      var ta = horodatage(a), tb = horodatage(b);
      if (ta === null && tb === null) return 0;
      if (ta === null) return 1;
      if (tb === null) return -1;
      return tb - ta;
    });

    var limite = cfg.affichageInitial > 0 ? cfg.affichageInitial : liste.length;
    var anneeCourante = null, nCartes = 0, extras = [];

    liste.forEach(function (p) {
      var ts = horodatage(p);
      var an = ts === null ? "Autres productions" : new Date(p.date).getFullYear();
      var enTete = null;
      if (an !== anneeCourante) {
        anneeCourante = an;
        enTete = el("li", "annee");
        enTete.appendChild(el("span", "", String(an)));
        grille.appendChild(enTete);
      }

      var li = el("li", "carte");
      var a = el("a", "ligne-lien");
      a.href = lienSur(p.lien);
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", R.verbe + " : " + p.titre + " (nouvel onglet)");

      var vignette = el("div", "vignette");
      var glyphe = el("span", "vignette-icone", R.icone);
      glyphe.setAttribute("aria-hidden", "true");
      vignette.appendChild(glyphe);
      if (p.image) {
        var im = el("img");
        im.src = fichierSur(p.image);
        im.alt = "";
        im.loading = "lazy";
        im.onerror = function () { im.remove(); };   // image introuvable : on garde la vignette colorée
        vignette.appendChild(im);
      }
      a.appendChild(vignette);

      var corps = el("div", "corps");
      var haut = el("div", "carte-haut");
      haut.appendChild(el("span", "badge", R.badge));
      if (p.abonnes) haut.appendChild(el("span", "badge abonnes", "Abonnés"));
      if (ts !== null) haut.appendChild(el("span", "date", dateFr(p.date)));
      corps.appendChild(haut);
      corps.appendChild(el("h3", "", p.titre));
      if (p.media) corps.appendChild(el("p", "media", p.media));
      if (p.description) corps.appendChild(el("p", "desc", p.description));
      a.appendChild(corps);
      a.appendChild(el("span", "fleche", "↗"));
      li.appendChild(a);
      grille.appendChild(li);

      nCartes++;
      if (nCartes > limite) {
        li.classList.add("extra");
        if (enTete) { enTete.classList.add("extra"); extras.push(enTete); }
        extras.push(li);
      } else if (observer) { observer.observe(li); } else { li.classList.add("visible"); }
    });

    if (extras.length) {
      var reste = nCartes - limite;
      var libelle = reste > 1 ? "Voir les " + reste + " autres ↓" : "Voir l'autre production ↓";
      var btn = el("button", "btn btn-plein", libelle);
      btn.type = "button";
      btn.setAttribute("aria-expanded", "false");
      btn.addEventListener("click", function () {
        var ouvert = btn.getAttribute("aria-expanded") === "true";
        extras.forEach(function (x) {
          if (ouvert) { x.classList.add("extra"); x.classList.remove("visible"); }
          else { x.classList.remove("extra"); x.classList.add("visible"); }
        });
        btn.setAttribute("aria-expanded", ouvert ? "false" : "true");
        btn.textContent = ouvert ? libelle : "Réduire ↑";
        if (ouvert) sec.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      var zone = el("div", "zone-btn");
      zone.appendChild(btn);
      sec.appendChild(zone);
    }
    rub.appendChild(sec);
  });

  if (!stats.children.length) stats.hidden = true;
  entreesMenu.push({ id: "contact", txt: "Contact" });

  var dec = $("btn-decouvrir");
  if (premiereRubrique) dec.href = "#" + premiereRubrique; else dec.hidden = true;

  /* ----- Navigation (barre sur grand écran + menu plein écran) ----- */
  var nav = $("nav-inline");
  entreesMenu.forEach(function (e) {
    var a = el("a", "", e.txt);
    a.href = "#" + e.id;
    nav.appendChild(a);
  });

  var menu = $("menu"), btnMenu = $("btn-menu"), ul = $("menu-liste");
  entreesMenu.forEach(function (e, i) {
    var li = el("li");
    var a = el("a", "", e.txt);
    a.href = "#" + e.id;
    a.style.setProperty("--i", i);
    a.addEventListener("click", fermer);
    li.appendChild(a);
    ul.appendChild(li);
  });
  function ouvrir() {
    menu.hidden = false;
    btnMenu.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-ouvert");
    var premier = menu.querySelector("a"); if (premier) premier.focus();
  }
  function fermer() {
    menu.hidden = true;
    btnMenu.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-ouvert");
  }
  btnMenu.addEventListener("click", function () { menu.hidden ? ouvrir() : fermer(); });
  $("fermer-menu").addEventListener("click", function () { fermer(); btnMenu.focus(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !menu.hidden) { fermer(); btnMenu.focus(); } });

  /* ----- Contacts ----- */
  var ct = C.contact || {};
  $("titre-contact").textContent = ct.titre || "Contact";
  $("texte-contact").textContent = ct.texte || "";
  $("texte-contact").hidden = !ct.texte;

  var tel = $("lien-tel");
  if (ct.telephone) {
    tel.href = "tel:" + ct.telephone.replace(/[^\d+]/g, "");
    $("txt-tel").textContent = ct.telephone;
  } else { tel.parentNode.hidden = true; }

  var mail = $("lien-mail");
  if (ct.email) {
    mail.href = "mailto:" + ct.email;
    $("txt-mail").textContent = ct.email;
  } else { mail.parentNode.hidden = true; }

  var lk = $("lien-linkedin");
  if (ct.linkedin) { lk.href = lienSur(ct.linkedin); } else { lk.parentNode.hidden = true; }

  $("copy").textContent = "© " + new Date().getFullYear() + " " + C.nom;
})();
