/* Portal Metal — busca, filtros, navegação e demais funcionalidades.
   A navegação entre seções é por âncoras na página única (menu fixo do
   index.html + rolagem suave do style.css), sem recarregar a página.
   Aqui ficam a busca por banda, país ou cidade (que filtra as sessões
   de continentes.js) e o botão de limpar a busca. */
(function () {
  "use strict";

  /* ---------- Busca por banda, país, cidade ou gênero ---------- */
  var qEl = document.getElementById("paises-q");
  var genreBtns = document.querySelectorAll(".genre-nav button[data-genre]");
  function markGenre(value) {
    genreBtns.forEach(function (btn) {
      var on = btn.getAttribute("data-genre") === value;
      btn.classList.toggle("on", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  var debounce = null;
  qEl.addEventListener("input", function () {
    markGenre(qEl.value.trim().toLowerCase());
    clearTimeout(debounce);
    debounce = setTimeout(function () {
      window.PortalMetalContinentes.render(qEl.value);
    }, 180);
  });
  genreBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var genre = btn.getAttribute("data-genre");
      qEl.value = genre;
      markGenre(genre);
      window.PortalMetalContinentes.render(genre);
    });
  });
  document.getElementById("paises-clear").addEventListener("click", function () {
    qEl.value = "";
    markGenre("");
    window.PortalMetalContinentes.render("");
    document.getElementById("continentes").scrollIntoView({ behavior: document.documentElement.classList.contains("modo-leve") ? "auto" : "smooth", block: "start" });
  });
  markGenre("");
  window.PortalMetalContinentes.render(qEl.value);

  /* ---------- Legendary Thrash Scenes: banda fundamental clicável ----------
     Toque no nome de uma banda fundamental de uma cena abre a ficha
     dela no portal (a mesma ficha da lista de bandas do país). */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest(".scene-band");
    if (!btn) return;
    window.PortalMetalContinentes.abrirBanda(
      btn.getAttribute("data-band"), btn.getAttribute("data-country"));
  });
})();
