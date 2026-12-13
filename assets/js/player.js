/* Portal Metal — player global do topo.
   Toca as faixas das tracklists (botões vermelhos redondos .t-play) a
   partir das fontes do Archive.org cadastradas em bandas.js, com
   play/pause, anterior, próximo, progresso, tempo, volume e avanço
   automático para a faixa seguinte do mesmo álbum. */
/* ---------- Player global das faixas ---------- */
(function () {
  var box = document.getElementById("player");
  var audio = document.getElementById("p-audio");
  var toggle = document.getElementById("p-toggle");
  var titleEl = document.getElementById("p-title");
  var subEl = document.getElementById("p-sub");
  var seek = document.getElementById("p-seek");
  var timeEl = document.getElementById("p-time");
  var closeBtn = document.getElementById("p-close");
  var prevBtn = document.getElementById("p-prev");
  var nextBtn = document.getElementById("p-next");
  var vol = document.getElementById("p-vol");
  var currentBtn = null;
  var shuffleOn = false, repeatMode = 0; /* 0 desligado, 1 fila, 2 faixa */
  /* Histórico persistido no navegador (sem cadastro); se o
     armazenamento estiver bloqueado, vale só nesta visita. */
  var HISTORY_KEY = "portal-metal:historico-player:v1";
  var history = [];
  try {
    var savedHistory = JSON.parse(window.localStorage.getItem(HISTORY_KEY) || "[]");
    if (Array.isArray(savedHistory)) {
      history = savedHistory.filter(function (h) { return typeof h === "string" && h; }).slice(0, 12);
    }
  } catch (err) { history = []; }
  function saveHistory() {
    try { window.localStorage.setItem(HISTORY_KEY, JSON.stringify(history)); } catch (err) {}
  }
  var shuffleBtn = document.getElementById("p-shuffle");
  var repeatBtn = document.getElementById("p-repeat");
  var queueBtn = document.getElementById("p-queue-btn");
  var queueBox = document.getElementById("p-queue");
  var FAIXAS = (window.PortalMetalDados && window.PortalMetalDados.FAIXAS) || [];

  /* Fonte do Archive.org da faixa do botão, pelo catálogo de bandas.js */
  function fonteDaFaixa(btn) {
    var banda = btn.getAttribute("data-band");
    var album = btn.getAttribute("data-album");
    var titulo = btn.getAttribute("data-title");
    for (var i = 0; i < FAIXAS.length; i++) {
      var f = FAIXAS[i];
      if (f.banda === banda && f.album === album && f.titulo === titulo) return f;
    }
    return null;
  }

  function fmt(t) {
    if (!isFinite(t) || t < 0) t = 0;
    var m = Math.floor(t / 60), s = Math.floor(t % 60);
    return m + ":" + (s < 10 ? "0" : "") + s;
  }
  function urlFor(item, file) {
    return "https://archive.org/download/" + item + "/" +
      file.split("/").map(encodeURIComponent).join("/");
  }
  function clearMarks() {
    var lis = document.querySelectorAll("ol.tracks li.playing");
    for (var i = 0; i < lis.length; i++) lis[i].classList.remove("playing");
    var btns = document.querySelectorAll(".t-play");
    for (var j = 0; j < btns.length; j++) btns[j].textContent = "▶";
  }
  function mark(btn) {
    clearMarks();
    if (btn) {
      var li = btn.closest("li");
      if (li) li.classList.add("playing");
      btn.textContent = audio.paused ? "▶" : "❚❚";
    }
    toggle.textContent = audio.paused ? "▶" : "❚❚";
  }
  function playBtn(btn) {
    if (currentBtn === btn && !audio.paused) { audio.pause(); mark(btn); return; }
    if (currentBtn === btn && audio.src) { audio.play(); mark(btn); return; }
    var fonte = fonteDaFaixa(btn);
    if (!fonte) return;
    currentBtn = btn;
    audio.src = urlFor(fonte.item, fonte.arquivo);
    titleEl.textContent = btn.getAttribute("data-title");
    subEl.textContent = btn.getAttribute("data-band") + " — " + btn.getAttribute("data-album") + " · Áudio via Archive.org";
    box.classList.add("on");
    audio.play();
    mark(btn);
    var label = btn.getAttribute("data-band") + " — " + btn.getAttribute("data-title");
    if (history[0] !== label) { history.unshift(label); history = history.slice(0, 12); saveHistory(); }
    renderQueue();
    document.dispatchEvent(new CustomEvent("portalmetal:history", { detail: history.slice() }));
  }
  var plays = document.querySelectorAll(".t-play");
  for (var k = 0; k < plays.length; k++) {
    plays[k].addEventListener("click", function () { playBtn(this); });
  }
  /* Anterior / próxima: só dentro da tracklist do álbum da faixa atual */
  function siblingBtn(dir) {
    if (!currentBtn) return null;
    var list = currentBtn.closest("ol.tracks");
    if (!list) return null;
    var btns = list.querySelectorAll(".t-play");
    var idx = -1;
    for (var i = 0; i < btns.length; i++) {
      if (btns[i] === currentBtn) { idx = i; break; }
    }
    if (idx < 0) return null;
    var target = idx + dir;
    if (target < 0 || target >= btns.length) return null;
    return btns[target];
  }
  function albumBtns() {
    if (!currentBtn) return [];
    var list = currentBtn.closest("ol.tracks");
    return list ? Array.prototype.slice.call(list.querySelectorAll(".t-play")) : [];
  }
  function step(dir) {
    if (dir > 0 && shuffleOn) {
      var all = albumBtns().filter(function (b) { return b !== currentBtn; });
      if (all.length) { playBtn(all[Math.floor(Math.random() * all.length)]); return; }
    }
    var btn = siblingBtn(dir);
    if (btn) { playBtn(btn); return; }
    if (dir > 0 && repeatMode === 1) {
      var first = albumBtns()[0];
      if (first && first !== currentBtn) { playBtn(first); return; }
    }
    if (dir < 0 && audio.src) {
      audio.currentTime = 0;
      if (audio.paused) audio.play();
    }
  }
  prevBtn.addEventListener("click", function () { step(-1); });
  nextBtn.addEventListener("click", function () { step(1); });
  audio.volume = vol.value / 100;
  vol.addEventListener("input", function () {
    audio.volume = vol.value / 100;
  });
  toggle.addEventListener("click", function () {
    if (!audio.src) return;
    if (audio.paused) audio.play(); else audio.pause();
    mark(currentBtn);
  });
  closeBtn.addEventListener("click", function () {
    audio.pause();
    audio.removeAttribute("src");
    audio.load();
    currentBtn = null;
    clearMarks();
    toggle.textContent = "▶";
    box.classList.remove("on");
  });
  audio.addEventListener("timeupdate", function () {
    if (audio.duration) seek.value = Math.floor(audio.currentTime / audio.duration * 1000);
    timeEl.textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
  });
  audio.addEventListener("loadedmetadata", function () {
    timeEl.textContent = "0:00 / " + fmt(audio.duration);
  });
  audio.addEventListener("play", function () { mark(currentBtn); });
  audio.addEventListener("pause", function () { mark(currentBtn); });
  audio.addEventListener("ended", function () {
    if (repeatMode === 2 && audio.src) { audio.currentTime = 0; audio.play(); return; }
    if (shuffleOn || repeatMode === 1) { step(1); if (!audio.paused) return; }
    var btn = siblingBtn(1);
    if (btn) { playBtn(btn); return; }
    clearMarks(); toggle.textContent = "▶";
  });
  seek.addEventListener("input", function () {
    if (audio.duration) audio.currentTime = seek.value / 1000 * audio.duration;
  });

  function renderQueue() {
    if (!queueBox) return;
    var btns = albumBtns();
    if (!btns.length) { queueBox.innerHTML = '<p class="p-queue-empty">Nenhuma fila — toque numa faixa de um álbum em destaque.</p>'; return; }
    queueBox.innerHTML = '<p class="p-queue-title">Fila — ' +
      currentBtn.getAttribute("data-band") + " · " + currentBtn.getAttribute("data-album") + "</p>" +
      btns.map(function (b, i) {
        return '<button type="button" class="p-queue-item' + (b === currentBtn ? " on" : "") +
          '" data-qi="' + i + '">' + (i + 1) + ". " + b.getAttribute("data-title") + "</button>";
      }).join("");
    queueBox.querySelectorAll(".p-queue-item").forEach(function (el) {
      el.addEventListener("click", function () { playBtn(btns[Number(el.getAttribute("data-qi"))]); });
    });
  }
  if (shuffleBtn) shuffleBtn.addEventListener("click", function () {
    shuffleOn = !shuffleOn;
    shuffleBtn.classList.toggle("on", shuffleOn);
    shuffleBtn.setAttribute("aria-pressed", shuffleOn ? "true" : "false");
  });
  if (repeatBtn) repeatBtn.addEventListener("click", function () {
    repeatMode = (repeatMode + 1) % 3;
    repeatBtn.classList.toggle("on", repeatMode > 0);
    repeatBtn.textContent = repeatMode === 2 ? "↻¹" : "↻";
    repeatBtn.setAttribute("aria-pressed", repeatMode > 0 ? "true" : "false");
    repeatBtn.setAttribute("aria-label", "Repetição: " + ["desligada", "fila do álbum", "faixa atual"][repeatMode]);
  });
  if (queueBtn) queueBtn.addEventListener("click", function () {
    var open = queueBox.hidden;
    queueBox.hidden = !open;
    queueBtn.setAttribute("aria-expanded", open ? "true" : "false");
    if (open) renderQueue();
  });

  /* Pausa pública: abrir um videoclipe incorporado na ficha da banda
     pausa o áudio do topo; fechar o vídeo não retoma o áudio. */
  window.PortalMetalPlayer = {
    historico: function () { return history.slice(); },
    pause: function () {
      if (!audio.paused) audio.pause();
      mark(currentBtn);
    }
  };
})();
