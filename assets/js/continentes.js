/* Portal Metal — sessões por continente e país.
   Atalhos dos continentes, grade de bandeiras nacionais oficiais
   (flag-icons, códigos ISO 3166-1 alpha-2, sem emojis) antes do nome da
   banda e na ficha individual, painel de cada país (cena, cidades,
   álbuns representativos, músicas e videoclipes) e ficha da banda.
   Os dados vêm de bandas.js; a busca é ligada em main.js, que chama
   PortalMetalContinentes.render(termo). */
(function () {
  "use strict";
  var D = window.PortalMetalDados;
  var CODES = D.CODES, CODE_NAME = D.CODE_NAME, NOTES = D.NOTES;
  var BANDS = D.BANDS, BAND_CODE = D.BAND_CODE;
  var PORTAL = D.PORTAL, PORTAL_AUDIO = D.PORTAL_AUDIO, STATUS = D.STATUS;
  var ALBUMS = D.ALBUMS, COUNTRY_LINKS = D.COUNTRY_LINKS;
  var VIDEO_SITES = D.VIDEO_SITES, CLIPS = D.CLIPS;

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

  function countryLinksHtml(c, bs) {
    var links = [];
    if (COUNTRY_LINKS[c]) links.push(COUNTRY_LINKS[c]);
    bs.forEach(function (b) {
      if (PORTAL[b.name]) {
        var ext = PORTAL[b.name][0].charAt(0) !== "#";
        links.push('<a href="' + PORTAL[b.name][0] + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + '>🎵 ' + esc(b.name) + ' — ouvir as músicas</a>');
      }
      if (VIDEO_SITES[b.name]) {
        links.push('<a href="' + VIDEO_SITES[b.name][0] + '" target="_blank" rel="noopener">▶ ' + esc(b.name) + ' — videoclipes oficiais</a>');
      }
      if (CLIPS[b.name]) {
        links.push('<a href="#ficha-' + esc(b.name) + '" data-open-band="' + esc(b.name) + '" data-open-country="' + esc(b.country) + '">▶ ' + esc(b.name) + ' — ' + CLIPS[b.name].length + ' videoclipes oficiais na ficha</a>');
      }
    });
    if (!links.length) return "<br><b>Músicas e videoclipes:</b> links oficiais não informados nesta base inicial.";
    return '<div class="country-links" aria-label="Músicas e videoclipes de ' + esc(c) + '">' + links.join("") + "</div>";
  }

  function render(termo) {
    var q = norm((termo || "").trim());
    var totalBands = 0, totalCountries = 0;
    var html = "";
    CONT_ORDER.forEach(function (k) {
      var countries = countriesOfCont(k).filter(function (c) {
        if (!q) return true;
        return BANDS.some(function (b) {
          return b.cont === k && b.country === c &&
            norm(b.name + " " + b.country + " " + b.region + " " + b.tags.join(" ")).indexOf(q) >= 0;
        });
      });
      if (!countries.length) return;
      var nBands = countries.reduce(function (acc, c) {
        return acc + BANDS.filter(function (b) { return b.cont === k && b.country === c; }).length;
      }, 0);
      totalBands += nBands; totalCountries += countries.length;
      html += '<div class="cont-session" id="cont-' + k + '">' +
        '<div class="cont-head"><h3>' + esc(CONTS[k]) + '</h3><span>' + countries.length + " país(es) · " + nBands + " banda(s) — toque em uma bandeira</span></div>" +
        '<div class="flag-grid" role="group" aria-label="Países de ' + esc(CONTS[k]) + '">';
      countries.forEach(function (c) {
        var n = BANDS.filter(function (b) { return b.country === c; }).length;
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
          var match = bs.filter(function (b) {
            return norm(b.name + " " + b.country + " " + b.region + " " + b.tags.join(" ")).indexOf(q) >= 0;
          });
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
          (ALBUMS[c] ? '<br><b>Álbuns representativos do país:</b><ul class="calbums">' + ALBUMS[c].map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul>" : "<br><b>Álbuns representativos:</b> não informados nesta base inicial.") +
          countryLinksHtml(c, BANDS.filter(function (b) { return b.country === c; })) +
          "</div>" +
          '<div class="band-rows">';
        bs.forEach(function (b) {
          html += '<button class="band-row" type="button" data-band="' + esc(b.name) + '" data-country="' + esc(b.country) + '">' +
            flagSpan(CODES[b.country], true) +
            '<span class="bname">' + esc(b.name) + "</span>" +
            '<span class="breg">' + esc(b.region || "Cidade não informada") + "</span>" +
            '<span class="btags">' + b.tags.slice(0, 2).map(function (t) { return '<span class="tagchip">' + esc(t.replace(" Thrash Metal", "")) + "</span>"; }).join("") +
            (CLIPS[b.name] ? '<span class="tagchip clipchip">▶ ' + CLIPS[b.name].length + " clipes</span>" : "") + "</span>" +
            '<span class="byr">' + (b.year || "—") + "</span></button>";
        });
        html += "</div></article>";
      });
      html += "</div>";
    });
    if (!totalBands) {
      sessionsEl.innerHTML = '<p class="atlas-empty">Nenhuma banda encontrada com essa busca. Limpe a busca para ver todos os continentes e países.</p>';
      countEl.innerHTML = "<b>0</b> banda(s) encontrada(s).";
      return;
    }
    countEl.innerHTML = "<b>" + totalBands + "</b> banda(s) em <b>" + totalCountries + "</b> país(es) e <b>" + CONT_ORDER.length + "</b> continentes — toque em uma bandeira para abrir as bandas do país.";
    sessionsEl.innerHTML = html;
    bindSessions();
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
    if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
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
    var rows = sessionsEl.querySelectorAll(".band-row");
    for (var r = 0; r < rows.length; r++) {
      rows[r].addEventListener("click", function () { openBand(this.getAttribute("data-band"), this.getAttribute("data-country")); });
    }
    var openers = sessionsEl.querySelectorAll("[data-open-band]");
    for (var o = 0; o < openers.length; o++) {
      openers[o].addEventListener("click", function (e) {
        e.preventDefault();
        openBand(this.getAttribute("data-open-band"), this.getAttribute("data-open-country"));
      });
    }
  }

  /* ----- Ficha da banda ----- */
  var modal = document.getElementById("band-modal");
  function openBand(name, country) {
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
      "Ficha da base de países do portal, em curadoria contínua. Histórico detalhado, formação, discografia completa e links oficiais entram conforme a confirmação das fontes — campos não confirmados aparecem como “não informado”. O player global do portal, com as faixas, fica sempre no topo da página.";
    var link = document.getElementById("bm-link");
    if (PORTAL[b.name]) {
      var ext = PORTAL[b.name][0].charAt(0) !== "#";
      link.innerHTML = '<a class="go-atlas" href="' + PORTAL[b.name][0] + '"' +
        (ext ? ' target="_blank" rel="noopener"' : "") + ">🎵 " + esc(PORTAL[b.name][1]) + " →</a>";
    } else { link.innerHTML = ""; }
    var video = document.getElementById("bm-video");
    var vhtml = "";
    if (VIDEO_SITES[b.name]) {
      vhtml += '<a class="go-atlas" href="' + VIDEO_SITES[b.name][0] + '" target="_blank" rel="noopener">▶ ' + esc(VIDEO_SITES[b.name][1]) + " →</a>";
    }
    if (CLIPS[b.name]) {
      vhtml += '<p class="clip-title">Videoclipes oficiais no YouTube (' + CLIPS[b.name].length + ')</p><ul class="clip-list">' +
        CLIPS[b.name].map(function (clip) {
          return '<li>▶ <a href="' + clip[1] + '" target="_blank" rel="noopener">' + esc(b.name) + " — " + esc(clip[0]) + "</a>" +
            (clip[2] ? ' <small class="clip-chan">canal oficial: ' + esc(clip[2]) + "</small>" : "") + "</li>";
        }).join("") + "</ul>";
    } else if (b.country === "Canadá") {
      vhtml += '<p class="clip-title">Videoclipes oficiais no YouTube</p>' +
        '<p class="bnote">Não foram encontrados 3 videoclipes desta banda em canais oficiais da banda ou da gravadora no YouTube — por isso nenhum link não oficial foi incluído nesta ficha.</p>';
    }
    video.innerHTML = vhtml;
    modal.hidden = false;
    modal.classList.add("on");
    document.getElementById("bm-close").focus();
  }
  function closeBand() { modal.classList.remove("on"); modal.hidden = true; }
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
    abrirBanda: openBand
  };
})();
