/* Démo Ekko Wood */
(function () {
  // Menu mobile
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  // Bandeau cookies (démo : seuls des cookies essentiels)
  var KEY = "demo_cookies_choix";
  var banner = document.querySelector(".cookies");
  function getChoice() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function setChoice(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function hide() { if (banner) banner.classList.remove("is-visible"); }
  function show() { if (banner) banner.classList.add("is-visible"); }
  if (banner) {
    if (!getChoice()) show();
    banner.addEventListener("click", function (e) {
      var b = e.target.closest("[data-cookies]");
      if (!b) return;
      var a = b.getAttribute("data-cookies");
      if (a === "prefs") {
        banner.querySelector(".cookies__prefs").classList.add("is-visible");
        b.style.display = "none";
        banner.querySelector('[data-cookies="save"]').style.display = "";
        return;
      }
      if (a === "save") {
        var stats = banner.querySelector("#ck-stats");
        setChoice(stats && stats.checked ? "stats" : "essentiels");
      } else { setChoice(a); }
      hide();
    });
  }
  document.querySelectorAll("[data-open-cookies]").forEach(function (el) {
    el.addEventListener("click", function (e) { e.preventDefault(); show(); });
  });

  // Formulaire de contact (démo : rien n'est envoyé)
  var form = document.querySelector("#form-devis");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var ok = document.querySelector(".form-ok");
      if (ok) { ok.classList.add("is-visible"); ok.scrollIntoView({ behavior: "smooth", block: "center" }); }
      form.reset();
    });
  }

  // Filtres des réalisations
  var filters = document.querySelectorAll(".filters button");
  filters.forEach(function (btn) {
    btn.addEventListener("click", function () {
      filters.forEach(function (b) { b.classList.remove("is-active"); });
      btn.classList.add("is-active");
      var cat = btn.getAttribute("data-filter");
      document.querySelectorAll(".work").forEach(function (w) {
        w.classList.toggle("is-hidden", cat !== "all" && w.getAttribute("data-cat") !== cat);
      });
    });
  });

  // Carrousel d'avis
  document.querySelectorAll("[data-slider]").forEach(function (sl) {
    var items = sl.querySelectorAll(".slide"), i = 0;
    function go(n) { items[i].classList.remove("is-on"); i = (n + items.length) % items.length; items[i].classList.add("is-on"); }
    var p = sl.querySelector("[data-prev]"), n = sl.querySelector("[data-next]");
    if (p) p.addEventListener("click", function () { go(i - 1); });
    if (n) n.addEventListener("click", function () { go(i + 1); });
  });

  // Année du copyright
  document.querySelectorAll("[data-year]").forEach(function (el) { el.textContent = new Date().getFullYear(); });
})();
