/* Portal Metal — busca, filtros, navegação e demais funcionalidades.
   A navegação entre seções é por âncoras na página única (menu fixo do
   index.html + rolagem suave do style.css), sem recarregar a página.
   Aqui ficam a busca por banda, país ou cidade (que filtra as sessões
   de continentes.js), o botão de limpar a busca e a contagem regressiva
   para o show em São Paulo. */
(function () {
  "use strict";

  /* ---------- Busca por banda, país ou cidade ---------- */
  var qEl = document.getElementById("paises-q");
  qEl.addEventListener("input", function () {
    window.PortalMetalContinentes.render(qEl.value);
  });
  document.getElementById("paises-clear").addEventListener("click", function () {
    qEl.value = "";
    window.PortalMetalContinentes.render("");
    document.getElementById("continentes").scrollIntoView({ behavior: "smooth", block: "start" });
  });
  window.PortalMetalContinentes.render(qEl.value);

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
