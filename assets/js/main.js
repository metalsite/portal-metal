/* Portal Metal — busca, filtros, navegação e demais funcionalidades.
   A navegação entre seções é por âncoras na página única (menu fixo do
   index.html + rolagem suave do style.css), sem recarregar a página.
   Aqui ficam a busca por banda, país ou cidade (que filtra as sessões
   de continentes.js), o botão de limpar a busca e a contagem regressiva
   para o show em São Paulo. */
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

  /* ---------- Contagem regressiva do show em SP ---------- */
(function () {
  var target = new Date("2026-12-17T17:00:00-03:00").getTime();
  var d = document.getElementById("cd-d"), h = document.getElementById("cd-h"),
      m = document.getElementById("cd-m"), s = document.getElementById("cd-s");
  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function tick() {
    var diff = target - Date.now();
    if (diff <= 0) {
      d.textContent = "0"; h.textContent = "00"; m.textContent = "00"; s.textContent = "00";
      return;
    }
    var days = Math.floor(diff / 86400000);
    var hours = Math.floor(diff % 86400000 / 3600000);
    var mins = Math.floor(diff % 3600000 / 60000);
    var secs = Math.floor(diff % 60000 / 1000);
    d.textContent = days; h.textContent = pad(hours); m.textContent = pad(mins); s.textContent = pad(secs);
  }
  tick();
  setInterval(tick, 1000);
})();
})();
