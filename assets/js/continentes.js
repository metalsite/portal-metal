/* Portal Metal — sessões por continente e país.
   Atalhos dos continentes, grade de bandeiras nacionais oficiais
   (flag-icons, códigos ISO 3166-1 alpha-2, sem emojis) antes do nome da
   banda e na ficha individual, painel de cada país (cena, cidades,
   álbuns representativos, músicas e a lista de bandas — sem
   quantidade nem links de vídeos) e ficha da banda, onde a
   discografia completa de álbuns de estúdio (ano, título e
   gravadora quando disponível, com o link "▶ full album" de cada
   álbum que tem o disco completo no YouTube) e os videoclipes
   oficiais aparecem e tocam incorporados no próprio site. Os dados
   vêm de bandas.js e discografia.js; a busca é ligada em main.js,
   que chama PortalMetalContinentes.render(termo). */
(function () {
  "use strict";
  var D = window.PortalMetalDados;
  var CODES = D.CODES, CODE_NAME = D.CODE_NAME, NOTES = D.NOTES;
  var BANDS = D.BANDS, BAND_CODE = D.BAND_CODE;
  var PORTAL = D.PORTAL, PORTAL_AUDIO = D.PORTAL_AUDIO, STATUS = D.STATUS;
  var ALBUMS = D.ALBUMS, COUNTRY_LINKS = D.COUNTRY_LINKS;
  var FULL_ALBUM_VIDEOS = D.FULL_ALBUM_VIDEOS || {};
  var VIDEO_SITES = D.VIDEO_SITES, CLIPS = D.CLIPS, CLIPS_NONE = D.CLIPS_NONE || {};
  /* Discografia completa por banda ("Nome|País" -> [ano, título,
     gravadora, videoId] por álbum de estúdio), de discografia.js. */
  /* Discografia carregada sob demanda: discografia.js (~1,2 MB) só
     entra quando uma ficha ou a busca avançada precisa dela. */
  var discoPromise = null;
  function ensureDiscografia() {
    if (window.PortalMetalDiscografia) return Promise.resolve(window.PortalMetalDiscografia);
    if (!discoPromise) {
      discoPromise = new Promise(function (resolve) {
        var s = document.createElement("script");
        s.src = "assets/js/discografia.js";
        s.onload = function () { resolve(window.PortalMetalDiscografia || {}); };
        s.onerror = function () { discoPromise = null; resolve({}); };
        document.head.appendChild(s);
      });
    }
    return discoPromise;
  }
  function DISCOGRAPHY() { return window.PortalMetalDiscografia || {}; }

  var CONTS = {
    na: "América do Norte", ca: "América Central e Caribe", sa: "América do Sul",
    eu: "Europa", as: "Ásia", oc: "Oceania", af: "África"
  };
  /* Bandeira oficial via flag-icons (SVG em assets/img/flags/, ligado no style.css), pelo código ISO.
     title mostra o país no hover; com labeled, role/aria-label dão o
     país a leitores de tela e ao toque prolongado em celular. */
  function flagSpan(code, labeled) {
    if (!code || code.length !== 2) return "";
    var name = CODE_NAME[code] || code;
    var attrs = ' title="' + esc(name) + '"';
    if (labeled) attrs += ' role="img" aria-label="Bandeira de ' + esc(name) + '"';
    return '<span class="fi fi-' + code.toLowerCase() + '"' + attrs + "></span>";
  }
  function flagOf(code) { return flagSpan(code, false); }
  function statusOf(b) { return STATUS[b.name] || null; }
  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function norm(s) {
    return (s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  var countEl = document.getElementById("paises-count");
  var sessionsEl = document.getElementById("cont-sessions");
  var contNavEl = document.getElementById("cont-nav");
  var CONT_ORDER = ["na", "ca", "sa", "eu", "af", "as", "oc"];

  function bandsOfCont(k) { return BANDS.filter(function (b) { return b.cont === k; }); }
  function countriesOfCont(k) {
    var seen = {};
    bandsOfCont(k).forEach(function (b) { seen[b.country] = 1; });
    return Object.keys(seen).sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  }

  /* Atalhos do topo: um link por continente, com o total de bandas */
  CONT_ORDER.forEach(function (k) {
    var a = document.createElement("a");
    a.href = "#cont-" + k;
    a.innerHTML = esc(CONTS[k]) + " <small>" + bandsOfCont(k).length + "</small>";
    contNavEl.appendChild(a);
  });

  /* Painel do país (ao clicar na bandeira): só as bandas do país, sem
     quantidade de vídeos e sem contagem de clipes — os videoclipes
     aparecem somente na ficha, ao clicar no nome de uma banda. Os
     álbuns representativos citados aqui trazem o botão
     "▶ full album", como todo álbum citado no portal. */
  function countryLinksHtml(c, bs) {
    var links = [];
    if (COUNTRY_LINKS[c]) links.push(COUNTRY_LINKS[c]);
    bs.forEach(function (b) {
      if (PORTAL[b.name]) {
        var ext = PORTAL[b.name][0].charAt(0) !== "#";
        links.push('<a href="' + PORTAL[b.name][0] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '>🎵 ' + esc(b.name) + ' — ouvir as músicas</a>');
      }
    });
    if (!links.length) return "";
    return '<div class="country-links" aria-label="Músicas de ' + esc(c) + '">' + links.join("") + "</div>";
  }

  /* Botão "▶ full album" de um álbum citado no portal: o vídeo foi
     encontrado no YouTube pela busca "[banda] - [álbum] - Full album"
     e o ID fica em FULL_ALBUM_VIDEOS (bandas.js), chave
     "Banda — Álbum". Sem vídeo adequado, o botão abre o painel com
     'Vídeo indisponível para exibição no site'. */
  function fullAlbumBtnHtml(band, album, videoIdOverride) {
    var videoId = videoIdOverride || FULL_ALBUM_VIDEOS[band + " — " + album] || "";
    return '<button class="full-album-btn" type="button" aria-expanded="false"' +
      (videoId ? ' data-video-id="' + esc(videoId) + '"' : "") +
      ' data-band-name="' + esc(band) + '" data-clip-title="' + esc(album) + ' — full album"' +
      ' data-video-label="" aria-label="Assistir ao álbum completo ' + esc(album) + ", de " + esc(band) + ', aqui no site">▶ full album</button>';
  }
  function countryAlbumHtml(a) {
    var m = /^(.+?) — (.+?) \(\d{4}\)$/.exec(a);
    if (!m) return "<li>" + esc(a) + "</li>";
    return "<li><span>" + esc(a) + "</span> " + fullAlbumBtnHtml(m[2], m[1]) + "</li>";
  }

  var lastQuery = "";
  function render(termo) {
    lastQuery = termo || "";
    var q = norm((termo || "").trim());
    function bandMatches(b) {
      return !q || norm(b.name + " " + b.country + " " + b.region + " " + b.tags.join(" ")).indexOf(q) >= 0;
    }
    var totalBands = 0;
    /* Países únicos no total: um país com bandas em mais de um
       continente (ex.: Chipre, na Europa e na Ásia) conta uma só vez
       no contador geral — nunca somado por continente. */
    var uniqueCountries = {};
    var html = "";
    CONT_ORDER.forEach(function (k) {
      var countries = countriesOfCont(k).filter(function (c) {
        if (!q) return true;
        return BANDS.some(function (b) {
          return b.cont === k && b.country === c && bandMatches(b);
        });
      });
      if (!countries.length) return;
      var nBands = countries.reduce(function (acc, c) {
        return acc + BANDS.filter(function (b) { return b.cont === k && b.country === c && bandMatches(b); }).length;
      }, 0);
      totalBands += nBands;
      countries.forEach(function (c) { uniqueCountries[c] = 1; });
      html += '<div class="cont-session" id="cont-' + k + '">' +
        '<div class="cont-head"><h3>' + esc(CONTS[k]) + '</h3><span>' + countries.length + " país(es) · " + nBands + " banda(s) — toque em uma bandeira</span></div>" +
        '<div class="flag-grid" role="group" aria-label="Países de ' + esc(CONTS[k]) + '">';
      countries.forEach(function (c) {
        var n = BANDS.filter(function (b) { return b.country === c && bandMatches(b); }).length;
        html += '<button class="flag-card" type="button" data-country="' + esc(c) + '" data-cont="' + k + '" aria-expanded="false">' +
          '<span class="flag-big">' + flagOf(CODES[c]) + "</span>" +
          '<span class="fname">' + esc(c) + "</span>" +
          '<span class="fcount">' + n + (n === 1 ? " banda" : " bandas") + "</span></button>";
      });
      html += "</div>";
      countries.forEach(function (c) {
        var bs = BANDS.filter(function (b) { return b.country === c; }).slice()
          .sort(function (a, b) { return a.name.localeCompare(b.name, "pt-BR"); });
        if (q) {
          var match = bs.filter(bandMatches);
          if (match.length) bs = match;
        }
        var regions = {};
        BANDS.filter(function (b) { return b.country === c; }).forEach(function (b) { if (b.region) regions[b.region.split(",")[0]] = 1; });
        html += '<article class="country-group" data-country="' + esc(c) + '" data-cont="' + k + '">' +
          '<div class="country-head">' +
          '<span class="flag">' + flagOf(CODES[c]) + "</span>" +
          '<span class="ccode">' + esc(CODES[c] || "—") + "</span>" +
          "<h4>" + esc(c) + "</h4>" +
          '<span class="cmeta">' + esc(CONTS[k]) + "<br>" + bs.length + " banda(s)</span>" +
          "</div>" +
          '<div class="country-info"><b>' + flagOf(CODES[c]) + " " + esc(c) + "</b> · " + esc(CONTS[k]) + "<br><b>Resumo da cena:</b> " +
          esc(NOTES[c] || "Histórico da cena em curadoria — ainda não informado nesta base inicial.") +
          (Object.keys(regions).length ? "<br><b>Cidades e regiões da cena:</b> " + esc(Object.keys(regions).sort().join(" · ")) + "." : "") +
          (ALBUMS[c] ? '<br><b>Álbuns representativos do país:</b><ul class="calbums">' + ALBUMS[c].map(countryAlbumHtml).join("") + "</ul>" : "<br><b>Álbuns representativos:</b> não informados nesta base inicial.") +
          countryLinksHtml(c, BANDS.filter(function (b) { return b.country === c; })) +
          "</div>" +
          '<div class="band-rows" data-loaded=""></div></article>';
      });
      html += "</div>";
    });
    if (!totalBands) {
      sessionsEl.innerHTML = '<p class="atlas-empty">Nenhuma banda encontrada com essa busca. Limpe a busca para ver todos os continentes e países.</p>';
      countEl.innerHTML = "<b>0</b> banda(s) encontrada(s).";
      return;
    }
    countEl.innerHTML = "<b>" + totalBands + "</b> banda(s) em <b>" + Object.keys(uniqueCountries).length + "</b> país(es) e <b>" + CONT_ORDER.length + "</b> continentes — toque em uma bandeira para abrir as bandas do país.";
    sessionsEl.innerHTML = html;
    bindSessions();
  }

  /* Lista de bandas do país montada sob demanda e paginada (60 por
     vez, 30 no modo leve): a página não cria milhares de nós. */
  function rowPage() {
    return document.documentElement.classList.contains("modo-leve") ? 30 : 60;
  }
  function bandRowHtml(b) {
    return '<button class="band-row" type="button" data-band="' + esc(b.name) + '" data-country="' + esc(b.country) + '">' +
      flagSpan(CODES[b.country], true) +
      '<span class="bname">' + esc(b.name) + "</span>" +
      '<span class="breg">' + esc(b.region || "Cidade não informada") + "</span>" +
      '<span class="btags">' + b.tags.slice(0, 2).map(function (t) { return '<span class="tagchip">' + esc(t.replace(" Thrash Metal", "")) + "</span>"; }).join("") + "</span>" +
      '<span class="byr">' + (b.year || "—") + "</span></button>";
  }
  function fillCountryRows(group) {
    var box = group.querySelector(".band-rows");
    if (!box || box.getAttribute("data-loaded") === lastQuery) return;
    var country = group.getAttribute("data-country");
    var q = norm(lastQuery.trim());
    var bs = BANDS.filter(function (b) { return b.country === country; }).slice()
      .sort(function (a, b) { return a.name.localeCompare(b.name, "pt-BR"); });
    if (q) {
      var match = bs.filter(function (b) {
        return norm(b.name + " " + b.country + " " + b.region + " " + b.tags.join(" ")).indexOf(q) >= 0;
      });
      if (match.length) bs = match;
    }
    box.setAttribute("data-loaded", lastQuery);
    var shown = 0;
    function more() {
      var slice = bs.slice(shown, shown + rowPage());
      shown += slice.length;
      var oldBtn = box.querySelector(".rows-more");
      if (oldBtn) oldBtn.remove();
      box.insertAdjacentHTML("beforeend", slice.map(bandRowHtml).join(""));
      if (shown < bs.length) {
        var btn = document.createElement("button");
        btn.type = "button"; btn.className = "rows-more btn btn-ghost";
        btn.textContent = "Mostrar mais bandas (" + shown + " de " + bs.length + ")";
        btn.addEventListener("click", more);
        box.appendChild(btn);
      }
    }
    box.innerHTML = "";
    more();
  }
  function openCountry(country, cont) {
    var groups = sessionsEl.querySelectorAll('.country-group[data-cont="' + cont + '"]');
    for (var i = 0; i < groups.length; i++) {
      var isTarget = groups[i].getAttribute("data-country") === country;
      groups[i].classList.toggle("open", isTarget);
    }
    var cards = sessionsEl.querySelectorAll('.flag-card[data-cont="' + cont + '"]');
    for (var j = 0; j < cards.length; j++) {
      var on = cards[j].getAttribute("data-country") === country;
      cards[j].classList.toggle("on", on);
      cards[j].setAttribute("aria-expanded", on ? "true" : "false");
    }
    var target = sessionsEl.querySelector('.country-group[data-country="' + country + '"][data-cont="' + cont + '"]');
    if (target) { fillCountryRows(target); target.scrollIntoView({ behavior: document.documentElement.classList.contains("modo-leve") ? "auto" : "smooth", block: "start" }); }
  }

  function bindSessions() {
    var cards = sessionsEl.querySelectorAll(".flag-card");
    for (var i = 0; i < cards.length; i++) {
      cards[i].addEventListener("click", function () {
        var c = this.getAttribute("data-country"), k = this.getAttribute("data-cont");
        var group = sessionsEl.querySelector('.country-group[data-country="' + c + '"][data-cont="' + k + '"]');
        if (group && group.classList.contains("open")) {
          group.classList.remove("open");
          this.classList.remove("on");
          this.setAttribute("aria-expanded", "false");
          return;
        }
        openCountry(c, k);
      });
    }

  }

  sessionsEl.addEventListener("click", function (e) {
    var row = e.target.closest(".band-row");
    if (row) openBand(row.getAttribute("data-band"), row.getAttribute("data-country"));
  });

  /* ----- Vídeos incorporados (ficha da banda e álbuns citados) -----
     Ao clicar em um videoclipe da ficha ou em um link "▶ full album"
     de qualquer álbum citado no portal (cards das bandas, Mais
     thrash metal, álbuns representativos dos países, Legendary
     Thrash Scenes, show em São Paulo e Clássicos essenciais), o
     player embutido abre
     diretamente abaixo do item, dentro do site, em 16:9 responsivo,
     com a API do YouTube IFrame Player e youtube-nocookie.com. O
     iframe só é criado após o clique, há botão de fechar, apenas um
     vídeo fica aberto por vez e abrir um vídeo pausa o áudio do
     player do topo (fechar não retoma o áudio automaticamente). Se a
     incorporação estiver bloqueada ou não houver vídeo adequado,
     aparece 'Vídeo indisponível para exibição no site'. Nenhum vídeo
     direciona para o YouTube em outra aba. */
  var openClip = null; /* { btn, panel, player } */
  var ytCallbacks = [];
  var ytLoading = false;
  function loadYouTubeApi(cb) {
    if (window.YT && window.YT.Player) { cb(); return; }
    ytCallbacks.push(cb);
    if (ytLoading) return;
    ytLoading = true;
    var prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = function () {
      if (prevReady) prevReady();
      var cbs = ytCallbacks.slice();
      ytCallbacks = [];
      cbs.forEach(function (fn) { fn(); });
    };
    var script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = function () {
      var cbs = ytCallbacks.slice();
      ytCallbacks = [];
      ytLoading = false;
      cbs.forEach(function (fn) { fn(true); });
    };
    document.head.appendChild(script);
  }
  function showClipUnavailable(panel) {
    var frame = panel.querySelector(".clip-frame");
    if (frame) frame.innerHTML = '<p class="clip-unavailable">Vídeo indisponível para exibição no site</p>';
  }
  function closeVideo() {
    if (!openClip) return;
    if (openClip.player && openClip.player.destroy) {
      try { openClip.player.destroy(); } catch (e) { /* player já removido */ }
    }
    if (openClip.panel && openClip.panel.parentNode) openClip.panel.parentNode.removeChild(openClip.panel);
    if (openClip.item) openClip.item.classList.remove("has-video");
    if (openClip.btn) openClip.btn.setAttribute("aria-expanded", "false");
    openClip = null;
    /* Fechar o vídeo não retoma o áudio do topo automaticamente. */
  }
  function openVideo(btn) {
    if (openClip && openClip.btn === btn) { closeVideo(); return; }
    closeVideo();
    if (window.PortalMetalPlayer) window.PortalMetalPlayer.pause();
    var videoId = btn.getAttribute("data-video-id");
    var band = btn.getAttribute("data-band-name");
    var title = btn.getAttribute("data-clip-title");
    var label = btn.hasAttribute("data-video-label")
      ? btn.getAttribute("data-video-label") : "videoclipe oficial";
    var panel = document.createElement("div");
    panel.className = "clip-panel";
    panel.innerHTML =
      '<div class="clip-panel-head"><span>▶ ' + esc(band) + " — " + esc(title) +
      (label ? " — " + esc(label) : "") + "</span>" +
      '<button class="clip-close" type="button" aria-label="Fechar o vídeo">✕</button></div>' +
      '<div class="clip-frame"><div class="clip-target"></div></div>';
    btn.parentNode.appendChild(panel);
    btn.setAttribute("aria-expanded", "true");
    var item = btn.closest("li");
    if (item) item.classList.add("has-video");
    var state = { btn: btn, panel: panel, player: null, item: item };
    openClip = state;
    panel.scrollIntoView({ behavior: document.documentElement.classList.contains("modo-leve") ? "auto" : "smooth", block: "nearest" });
    if (!videoId) { showClipUnavailable(panel); return; }
    var timedOut = false;
    var timer = setTimeout(function () {
      timedOut = true;
      if (openClip === state && !state.player) showClipUnavailable(panel);
    }, 12000);
    loadYouTubeApi(function (failed) {
      clearTimeout(timer);
      if (openClip !== state) return;
      if (failed || timedOut || !(window.YT && window.YT.Player)) { showClipUnavailable(panel); return; }
      state.player = new window.YT.Player(panel.querySelector(".clip-target"), {
        host: "https://www.youtube-nocookie.com",
        videoId: videoId,
        playerVars: { autoplay: 1, rel: 0, playsinline: 1 },
        events: {
          onError: function () {
            /* 101/150: incorporação bloqueada pelo detentor dos direitos */
            if (openClip === state) showClipUnavailable(panel);
          }
        }
      });
    });
  }
  function onVideoAreaClick(e) {
    var closeBtn = e.target.closest(".clip-close");
    if (closeBtn) { closeVideo(); return; }
    var btn = e.target.closest(".clip-btn, .scene-full-btn, .full-album-btn");
    if (btn) openVideo(btn);
  }
  /* Delegação no documento: os botões "▶ full album" estão espalhados
     por todas as seções e também são criados na renderização dos
     países e da ficha. */
  document.addEventListener("click", onVideoAreaClick);

  /* ----- Ficha da banda ----- */
  var modal = document.getElementById("band-modal");
  function openBand(name, country) {
    if (!window.PortalMetalDiscografia) {
      ensureDiscografia().then(function () { openBand(name, country); });
      return;
    }
    var b = null;
    for (var i = 0; i < BANDS.length; i++) {
      if (BANDS[i].name === name && BANDS[i].country === country) { b = BANDS[i]; break; }
    }
    if (!b) return;
    document.getElementById("bm-name").innerHTML = flagSpan(CODES[b.country], true) + esc(b.name);
    document.getElementById("bm-country").innerHTML = flagSpan(CODES[b.country], false) + esc(b.country);
    document.getElementById("bm-region").textContent = b.region || "Não informado";
    document.getElementById("bm-cont").textContent = CONTS[b.cont];
    document.getElementById("bm-year").textContent = b.year || "Não informado";
    document.getElementById("bm-status").textContent = statusOf(b) || "Não informado nesta base";
    document.getElementById("bm-tags").innerHTML = b.tags.map(function (t) {
      return '<span class="tagchip">' + esc(t) + "</span>";
    }).join("");
    document.getElementById("bm-audio").textContent = PORTAL_AUDIO[b.name]
      ? "Sim — pelo player de faixas do portal / fã site"
      : "Não cadastrado nesta base";
    document.getElementById("bm-note").textContent =
      "Ficha da base de países do portal, em curadoria contínua. A discografia abaixo lista os álbuns de estúdio da banda, pesquisados em fontes como o MusicBrainz — campos não confirmados aparecem como “não informado”, nunca inventados. O player global do portal, com as faixas, fica sempre no topo da página.";
    var link = document.getElementById("bm-link");
    if (PORTAL[b.name]) {
      var ext = PORTAL[b.name][0].charAt(0) !== "#";
      link.innerHTML = '<a class="go-atlas" href="' + PORTAL[b.name][0] + '"' +
        (ext ? ' target="_blank" rel="noopener"' : "") + ">🎵 " + esc(PORTAL[b.name][1]) + " →</a>";
    } else { link.innerHTML = ""; }
    closeVideo();
    var video = document.getElementById("bm-video");
    var vhtml = "";
    /* Discografia completa: todos os álbuns de estúdio da banda, com
       ano, título e gravadora quando disponível. Cada álbum traz o
       botão "▶ full album": o vídeo do disco completo, encontrado no
       YouTube pela busca "[banda] - [álbum] - Full album", abre
       incorporado logo abaixo do item, aqui no site — nunca em outra
       aba. Sem vídeo adequado ou com a incorporação bloqueada, o
       botão abre o painel com 'Vídeo indisponível para exibição no
       site'. */
    var disco = DISCOGRAPHY()[b.name + "|" + b.country] || DISCOGRAPHY()[b.name] || [];
    if (disco.length) {
      var withVideo = disco.filter(function (a) {
        return a[3] || FULL_ALBUM_VIDEOS[b.name + " — " + a[1]];
      }).length;
      vhtml += '<p class="clip-title">Discografia — álbuns de estúdio (' + disco.length + ")</p>" +
        '<p class="bnote disco-note">Toque em “▶ full album” para assistir ao disco completo incorporado aqui no portal' +
        (withVideo ? " — " + withVideo + " de " + disco.length + " álbuns têm o full album no YouTube." : ".") + "</p>" +
        '<ol class="disco-list">' +
        disco.map(function (a) {
          return "<li>" +
            '<span class="disco-year">' + esc(a[0] || "—") + "</span>" +
            '<span class="disco-main"><span class="disco-title">' + esc(a[1]) + "</span>" +
            (a[2] ? '<small class="disco-label">' + esc(a[2]) + "</small>" : "") + "</span>" +
            fullAlbumBtnHtml(b.name, a[1], a[3]) +
            "</li>";
        }).join("") + "</ol>";
    } else {
      vhtml += '<p class="clip-title">Discografia — álbuns de estúdio</p>' +
        '<p class="bnote">A discografia desta banda ainda não foi confirmada nas fontes consultadas — nenhum álbum foi inventado nesta ficha.</p>';
      /* Sem discografia confirmada, mantém o(s) álbum(ns)
         representativo(s) já citados no portal, com o botão
         "▶ full album" incorporado, como em todo o site. */
      var bandAlbums = (ALBUMS[b.country] || []).filter(function (a) {
        var m = /^(.+?) — (.+?) \(\d{4}\)$/.exec(a);
        return m && m[2] === b.name;
      });
      if (bandAlbums.length) {
        vhtml += '<p class="clip-title">Álbum representativo — toque para assistir ao disco completo aqui no portal</p><ul class="calbums">' +
          bandAlbums.map(countryAlbumHtml).join("") + "</ul>";
      }
    }
    if (CLIPS[b.name]) {
      vhtml += '<p class="clip-title">Videoclipes oficiais (' + CLIPS[b.name].length + ') — toque para assistir aqui no portal</p><ul class="clip-list">' +
        CLIPS[b.name].map(function (clip) {
          var m = /[?&]v=([A-Za-z0-9_-]{11})/.exec(clip[1] || "");
          var videoId = m ? m[1] : "";
          return '<li><button class="clip-btn" type="button" aria-expanded="false" data-video-id="' + esc(videoId) +
            '" data-band-name="' + esc(b.name) + '" data-clip-title="' + esc(clip[0]) + '">' +
            '<span class="clip-chip">▶ vídeo</span><span class="clip-name">' + esc(b.name) + " — " + esc(clip[0]) + "</span>" +
            (clip[2] ? '<small class="clip-chan">canal oficial: ' + esc(clip[2]) + "</small>" : "") +
            "</button></li>";
        }).join("") + "</ul>";
    }
    if (CLIPS_NONE[b.name]) {
      /* Banda pesquisada sem 3 videoclipes em canais oficiais: os
         clipes oficiais encontrados (quando há) aparecem acima e a
         ficha explica a falta, sem nenhum link não oficial. */
      vhtml += (CLIPS[b.name] ? "" : '<p class="clip-title">Videoclipes oficiais</p>') +
        '<p class="bnote">Não foram encontrados 3 videoclipes desta banda em canais oficiais da banda ou da gravadora no YouTube — por isso nenhum link não oficial foi incluído nesta ficha.</p>';
    } else if (!CLIPS[b.name]) {
      vhtml += '<p class="clip-title">Videoclipes oficiais</p>' +
        '<p class="bnote">Ainda não foram cadastrados videoclipes oficiais desta banda nesta ficha — nenhum link não oficial foi incluído.</p>';
    }
    if (VIDEO_SITES[b.name]) {
      vhtml += '<a class="go-atlas" href="' + VIDEO_SITES[b.name][0] + '" target="_blank" rel="noopener">▶ ' + esc(VIDEO_SITES[b.name][1]) + " →</a>";
    }
    video.innerHTML = vhtml;
    modal.hidden = false;
    modal.classList.add("on");
    document.getElementById("bm-close").focus();
  }
  function closeBand() { closeVideo(); modal.classList.remove("on"); modal.hidden = true; }
  document.getElementById("bm-close").addEventListener("click", closeBand);
  modal.addEventListener("click", function (e) { if (e.target === modal) closeBand(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeBand(); });

  /* Bandeiras automáticas nos nomes de banda fora das sessões
     (cards do topo, cabeçalhos de “Mais thrash metal” e “Clássicos”):
     o elemento só declara a banda em data-flag-band e a bandeira é
     inserida a partir da associação centralizada BAND_CODE. */
  var flagged = document.querySelectorAll("[data-flag-band]");
  for (var f = 0; f < flagged.length; f++) {
    var fCode = BAND_CODE[flagged[f].getAttribute("data-flag-band")];
    if (!fCode) continue;
    var fHolder = document.createElement("span");
    fHolder.innerHTML = flagSpan(fCode, true);
    var fSpan = fHolder.firstChild;
    fSpan.classList.add("band-flag");
    flagged[f].insertBefore(fSpan, flagged[f].firstChild);
  }

  window.PortalMetalContinentes = {
    render: render,
    abrirPais: openCountry,
    abrirBanda: openBand,
    fecharBanda: closeBand,
    garantirDiscografia: ensureDiscografia
  };
})();
