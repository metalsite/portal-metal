/* Portal Metal — modo leve + PWA.
   Modo leve: alternância no cabeçalho, salva neste navegador; ligado,
   a ficha não busca foto/biografia da Wikipedia nem capas do
   MusicBrainz/Cover Art Archive, animações e imagens decorativas
   somem e as listas paginam menor — busca, fichas, discografias,
   full albums, clipes, favoritos e player seguem iguais.
   PWA: registra o service worker (sw.js na raiz), mostra o botão
   "Instalar app" quando o navegador oferece a instalação (ou a
   instrução do iPhone/iPad) e avisa quando há nova versão, sem
   recarregar sozinho no meio da navegação ou do player. */
(function () {
  "use strict";

  var LITE_KEY = "portal-metal:modo-leve:v1";
  var SUGGEST_KEY = "portal-metal:modo-leve-sugerido:v1";

  function lsGet(key) {
    try { return window.localStorage.getItem(key); } catch (err) { return null; }
  }
  function lsSet(key, value) {
    try { window.localStorage.setItem(key, value); } catch (err) { /* sem armazenamento, vale só nesta visita */ }
  }

  /* Link limpo aberto com o index em cache (offline) ou servido na
     própria rota: /portal-metal/banda/<slug> vira a rota interna
     #/banda/<slug> antes de a evolução montar o roteamento. */
  (function cleanRoute() {
    var m = /^(.*)\/(banda|genero|pais)\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?\/?$/.exec(location.pathname);
    if (m && !location.hash) {
      try {
        history.replaceState(null, "", m[1] + "/#/" + m[2] + "/" + m[3] + (m[4] ? "/" + m[4] : ""));
      } catch (err) { /* segue na rota atual */ }
    }
  })();

  /* ---------- Modo leve ---------- */
  var root = document.documentElement;
  function liteOn() { return root.classList.contains("modo-leve"); }
  window.PortalMetalLeve = liteOn;

  var toggle = document.getElementById("lite-toggle");
  function syncToggle() {
    if (!toggle) return;
    toggle.setAttribute("aria-pressed", liteOn() ? "true" : "false");
    var state = toggle.querySelector(".lite-state");
    if (state) state.textContent = liteOn() ? "ligado" : "desligado";
  }
  function setLite(on, save) {
    root.classList.toggle("modo-leve", !!on);
    if (save) lsSet(LITE_KEY, on ? "1" : "0");
    syncToggle();
    try {
      window.dispatchEvent(new CustomEvent("portal-metal:modo-leve", { detail: { ativo: !!on } }));
    } catch (err) { /* navegador antigo sem CustomEvent: vale no próximo abrir de ficha */ }
  }
  /* A classe já entra no <head> (script inline) para não piscar o
     visual completo; aqui só sincroniza o botão e a escolha salva. */
  if (lsGet(LITE_KEY) === "1") root.classList.add("modo-leve");
  if (lsGet(LITE_KEY) === "0") root.classList.remove("modo-leve");
  syncToggle();
  if (toggle) {
    toggle.addEventListener("click", function () { setLite(!liteOn(), true); });
  }

  /* Altura real do cabeçalho fixo -> --topbar-h: hero, player e
     âncoras acompanham quando o menu quebra de linha, o botão
     Instalar aparece ou as fontes terminam de carregar. */
  (function syncTopbar() {
    var header = document.querySelector(".topbar");
    if (!header) return;
    function apply() {
      root.style.setProperty("--topbar-h", header.offsetHeight + "px");
    }
    apply();
    window.addEventListener("resize", apply);
    window.addEventListener("orientationchange", apply);
    if ("ResizeObserver" in window) new ResizeObserver(apply).observe(header);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(apply).catch(function () {});
  })();

  /* ---------- Avisos discretos (nova versão, sugestão, iOS) ---------- */
  var banner = document.getElementById("pwa-banner");
  var bannerQueue = [];
  var bannerBusy = false;
  function showBanner(html, wire) {
    if (!banner) return;
    if (bannerBusy) { bannerQueue.push([html, wire]); return; }
    bannerBusy = true;
    banner.innerHTML = html;
    banner.hidden = false;
    if (wire) wire(banner, closeBanner);
    var close = banner.querySelector("[data-banner-close]");
    if (close) close.addEventListener("click", closeBanner);
  }
  function closeBanner() {
    if (!banner) return;
    banner.hidden = true;
    banner.innerHTML = "";
    bannerBusy = false;
    var next = bannerQueue.shift();
    if (next) showBanner(next[0], next[1]);
  }

  /* Sugestão automática, sem forçar: economia de dados ou conexão
     lenta, e só se o visitante nunca escolheu nem dispensou o aviso. */
  (function suggestLite() {
    if (liteOn() || lsGet(LITE_KEY) !== null || lsGet(SUGGEST_KEY) === "1") return;
    var conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (!conn) return;
    var slow = conn.saveData === true || conn.effectiveType === "slow-2g" || conn.effectiveType === "2g";
    if (!slow) return;
    showBanner(
      '<p><b>Conexão lenta ou economia de dados detectada.</b> O modo leve desliga foto/biografia automáticas, capas e animações — o catálogo inteiro continua aqui.</p>' +
      '<div class="pwa-banner-btns"><button type="button" class="btn btn-red" data-lite-on>Ativar modo leve</button>' +
      '<button type="button" class="btn btn-ghost" data-banner-close>Agora não</button></div>',
      function (box) {
        box.querySelector("[data-lite-on]").addEventListener("click", function () {
          setLite(true, true);
          closeBanner();
        });
        box.querySelector("[data-banner-close]").addEventListener("click", function () {
          lsSet(SUGGEST_KEY, "1");
        });
      }
    );
  })();

  /* ---------- Instalação (PWA) ---------- */
  var installBtn = document.getElementById("install-app");
  var deferredPrompt = null;
  function isStandalone() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }
  function isIOS() {
    var ua = navigator.userAgent || "";
    return /iPhone|iPad|iPod/i.test(ua) ||
      (/Macintosh/i.test(ua) && navigator.maxTouchPoints > 1);
  }
  function hideInstall() { if (installBtn) installBtn.hidden = true; }

  if (installBtn && !isStandalone()) {
    window.addEventListener("beforeinstallprompt", function (event) {
      event.preventDefault();
      deferredPrompt = event;
      installBtn.hidden = false;
    });
    window.addEventListener("appinstalled", function () {
      deferredPrompt = null;
      hideInstall();
    });
    /* iPhone/iPad não disparam beforeinstallprompt: o botão abre a
       instrução curta do Safari em vez de fingir uma instalação. */
    if (isIOS()) installBtn.hidden = false;
    installBtn.addEventListener("click", function () {
      if (deferredPrompt) {
        var promptEvent = deferredPrompt;
        deferredPrompt = null;
        promptEvent.prompt();
        if (promptEvent.userChoice) {
          promptEvent.userChoice.then(function (choice) {
            if (choice && choice.outcome === "accepted") hideInstall();
            else if (!isIOS()) hideInstall(); /* o convite do navegador não volta nesta visita */
          }).catch(function () { hideInstall(); });
        }
        return;
      }
      if (isIOS()) {
        showBanner(
          '<p><b>Instalar o Portal Metal no iPhone/iPad:</b> toque em <b>Compartilhar</b> (o quadrado com a seta para cima) e depois em <b>Adicionar à Tela de Início</b>. O portal abre em tela cheia, com ícone próprio.</p>' +
          '<div class="pwa-banner-btns"><button type="button" class="btn btn-ghost" data-banner-close>Entendi</button></div>'
        );
      }
    });
  } else {
    hideInstall();
  }

  /* ---------- Service worker + aviso de nova versão ---------- */
  var secure = location.protocol === "https:" ||
    location.hostname === "localhost" || location.hostname === "127.0.0.1";
  if (!("serviceWorker" in navigator) || !secure) return;

  var reloading = false;
  var updateAccepted = false;
  function offerUpdate(worker) {
    if (!worker) return;
    showBanner(
      '<p><b>Nova versão disponível — recarregar</b> para usar a atualização. Nada é recarregado sozinho: sua navegação e o player seguem como estão até você tocar.</p>' +
      '<div class="pwa-banner-btns"><button type="button" class="btn btn-red" data-update-reload>Recarregar</button>' +
      '<button type="button" class="btn btn-ghost" data-banner-close>Depois</button></div>',
      function (box) {
        box.querySelector("[data-update-reload]").addEventListener("click", function () {
          updateAccepted = true;
          worker.postMessage({ type: "SKIP_WAITING" });
        });
      }
    );
  }

  navigator.serviceWorker.addEventListener("controllerchange", function () {
    /* Só recarrega quando o visitante aceitou a nova versão no aviso;
       a primeira instalação (clients.claim) não mexe na página. */
    if (!updateAccepted || reloading) return;
    reloading = true;
    location.reload();
  });

  try {
    navigator.serviceWorker.register("sw.js", { scope: "./" }).then(function (registration) {
      /* Já existe uma versão nova esperando (ex.: aba reaberta). */
      if (registration.waiting && navigator.serviceWorker.controller) {
        offerUpdate(registration.waiting);
      }
      registration.addEventListener("updatefound", function () {
        var worker = registration.installing;
        if (!worker) return;
        worker.addEventListener("statechange", function () {
          if (worker.state === "installed" && navigator.serviceWorker.controller) {
            offerUpdate(worker);
          }
        });
      });
      /* Procura atualização ao voltar para a aba, sem custo contínuo. */
      document.addEventListener("visibilitychange", function () {
        if (document.visibilityState === "visible") {
          registration.update().catch(function () { /* offline: tenta na próxima */ });
        }
      });
    }).catch(function () { /* sem service worker o portal segue online, como antes */ });
  } catch (err) { /* idem */ }
})();
