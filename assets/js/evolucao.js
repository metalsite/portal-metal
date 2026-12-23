/* Portal Metal — evolução: rotas individuais por banda/gênero/país/
   álbum (#/banda/<slug>), busca avançada combinada, descoberta
   (banda do dia, sorteios, décadas), favoritos salvos no navegador
   (localStorage, sem cadastro), ficha
   enriquecida sob demanda (Wikipedia + capas via MusicBrainz/Cover
   Art Archive), enciclopédia de gêneros/gravadoras, estatísticas
   editoriais e painel de qualidade dos dados.
   Tudo calculado da base existente (bandas.js + discografia.js sob
   demanda); nenhum dado é inventado — lacunas aparecem como tal. */
(function () {
  "use strict";
  var D = window.PortalMetalDados;
  if (!D) return;
  var BANDS = D.BANDS, CODES = D.CODES, STATUS = D.STATUS || {};
  var CLIPS = D.CLIPS || {};
  var CONTS = { na: "América do Norte", ca: "América Central e Caribe", sa: "América do Sul", eu: "Europa", as: "Ásia", oc: "Oceania", af: "África" };

  function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
  function slugify(s) {
    return norm(s).replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "banda";
  }
  function flag(code) {
    if (!code) return "";
    return '<span class="fi fi-' + code.toLowerCase() + '" title="' + esc(D.CODE_NAME[code] || code) + '"></span>';
  }
  function disco() { return window.PortalMetalDiscografia || {}; }
  function discoOf(b) { return disco()[b.name + "|" + b.country] || disco()[b.name] || []; }
  function hasFull(b) { return discoOf(b).some(function (a) { return !!a[3]; }); }
  /* Modo leve (pwa.js): sem enriquecimento externo na ficha. */
  function liteOn() { return document.documentElement.classList.contains("modo-leve"); }
  function scrollBehavior() {
    if (liteOn()) return "auto";
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return "auto";
    return "smooth";
  }

  /* ---------- Gêneros canônicos (19) ---------- */
  var GENRES = [
    { slug: "thrash-metal", label: "Thrash Metal", test: function (t) { return t.indexOf("thrash") >= 0 || t.indexOf("crossover") >= 0; },
      hist: "Nasceu no início dos anos 80 na Bay Area e na Alemanha, misturando a velocidade do hardcore punk com riffs do heavy metal. Metallica, Slayer, Megadeth e Anthrax formam o Big Four americano; Kreator, Sodom e Destruction lideram a cena teutônica." },
    { slug: "death-metal", label: "Death Metal", test: function (t) { return t.indexOf("death") >= 0 && t.indexOf("melodic") < 0 && t.indexOf("melodico") < 0 && t.indexOf("grind") < 0 && t.indexOf("core") < 0; },
      hist: "Surgiu em meados dos anos 80, com Florida (Death, Morbid Angel) e Suécia (Entombed, Dismember) como polos: vocais guturais, afinações graves e brutalidade técnica que redefiniram o metal extremo." },
    { slug: "black-metal", label: "Black Metal", test: function (t) { return t === "black metal"; },
      hist: "Da primeira onda de Venom, Bathory e Hellhammer à segunda onda norueguesa de Mayhem, Burzum e Darkthrone: produção crua, atmosfera gelada e estética anticristã marcaram o gênero mais controverso do metal." },
    { slug: "doom-metal", label: "Doom Metal", test: function (t) { return /doom|sludge|stoner|drone/.test(t); },
      hist: "O metal lento e pesado herdeiro do Black Sabbath: riffs arrastados, clima sombrio e, nos subgêneros funeral e drone, faixas que viram paisagens sonoras de peso extremo." },
    { slug: "heavy-metal-tradicional", label: "Heavy Metal Tradicional", test: function (t) { return t === "heavy metal tradicional" || t === "heavy metal"; },
      hist: "A forma clássica do gênero, consolidada nos anos 70 e 80 por Judas Priest, Iron Maiden e Accept: guitarras gêmeas, refrões hínicos e a estética de couro e tachas." },
    { slug: "nwobhm", label: "NWOBHM", test: function (t) { return t === "nwobhm"; },
      hist: "A New Wave of British Heavy Metal (1979–1983) renovou o gênero no Reino Unido com Iron Maiden, Saxon, Def Leppard e dezenas de bandas independentes que influenciaram thrash, power e metal extremo." },
    { slug: "power-metal", label: "Power Metal", test: function (t) { return t === "power metal"; },
      hist: "Melodias velozes, vocais agudos e temas épicos: Helloween e Gamma Ray na Alemanha, Stratovarius na Finlândia e Angra no Brasil definiram o gênero mais luminoso do metal." },
    { slug: "speed-metal", label: "Speed Metal", test: function (t) { return t.indexOf("speed") === 0; },
      hist: "A ponte entre o heavy tradicional e o thrash: Motörhead, Exciter e Agent Steel aceleraram o metal no início dos anos 80 sem perder a melodia." },
    { slug: "groove-metal", label: "Groove Metal", test: function (t) { return t === "groove metal"; },
      hist: "Riffs sincopados e peso cadenciado: Pantera e Sepultura (na fase Chaos A.D.) criaram nos anos 90 a linguagem que dominaria o metal da década." },
    { slug: "melodic-death-metal", label: "Melodic Death Metal", test: function (t) { return t.indexOf("melodic death") >= 0 || t.indexOf("death metal melodico") >= 0; },
      hist: "O som de Gotemburgo: At the Gates, In Flames e Dark Tranquillity uniram a brutalidade do death metal a harmonias de guitarra inspiradas na NWOBHM." },
    { slug: "grindcore", label: "Grindcore", test: function (t) { return t.indexOf("grind") >= 0; },
      hist: "Napalm Death e Carcass fundiram hardcore punk e death metal em faixas curtíssimas e blast beats — o extremo do extremo, com letras de crítica social." },
    { slug: "metal-progressivo", label: "Metal Progressivo", test: function (t) { return t.indexOf("progressive") >= 0 || t.indexOf("progressivo") >= 0; },
      hist: "Complexidade rítmica e ambição composicional: Dream Theater, Fates Warning e Opeth levaram o virtuosismo do rock progressivo para dentro do metal." },
    { slug: "folk-metal", label: "Folk Metal", test: function (t) { return t === "folk metal"; },
      hist: "Instrumentos e melodias tradicionais dentro do metal: Skyclad, Finntroll e Eluveitie abriram caminho para cenas inteiras baseadas na cultura de cada país." },
    { slug: "pagan-metal", label: "Pagan Metal", test: function (t) { return t === "pagan metal"; },
      hist: "Temática pré-cristã e mitologias antigas, muitas vezes cantadas na língua natal — da Europa Oriental aos Bálcãs, é o metal das raízes e dos rituais." },
    { slug: "viking-metal", label: "Viking Metal", test: function (t) { return t === "viking metal"; },
      hist: "Bathory e Enslaved criaram a trilha sonora da era viking: coros, mares do norte e mitologia nórdica, hoje com bandas dos cinco continentes." },
    { slug: "metal-sinfonico", label: "Metal Sinfônico", test: function (t) { return t.indexOf("sinfonico") >= 0 || t.indexOf("symphonic") >= 0; },
      hist: "Orquestras, coros e vocais líricos: Therion, Nightwish e Within Temptation transformaram o metal em espetáculo grandioso a partir dos anos 90." },
    { slug: "metal-gotico", label: "Metal Gótico", test: function (t) { return t.indexOf("gotico") >= 0 || t.indexOf("gothic") >= 0; },
      hist: "Melancolia e romance sombrio: Paradise Lost, Type O Negative e Lacuna Coil misturaram doom, darkwave e metal em atmosferas de catedral." },
    { slug: "nu-metal", label: "Nu Metal", test: function (t) { return t === "nu metal"; },
      hist: "O fenômeno comercial do fim dos anos 90: Korn, Limp Bizkit e Linkin Park misturaram metal, hip hop e eletrônico e levaram o gênero às paradas do mundo inteiro." },
    { slug: "metalcore", label: "Metalcore", test: function (t) { return t === "metalcore"; },
      hist: "Metal extremo com breakdowns do hardcore: Killswitch Engage, As I Lay Dying e Architects definiram o som dominante do metal dos anos 2000 em diante." }
  ];
  function genresOf(b) {
    var tags = b.tags.map(norm);
    return GENRES.filter(function (g) { return tags.some(g.test); });
  }
  function genreBySlug(slug) { return GENRES.filter(function (g) { return g.slug === slug; })[0] || null; }

  /* ---------- Slugs únicos e permanentes ---------- */
  var slugOf = new Map(), bySlug = {};
  (function buildSlugs() {
    var counts = {};
    BANDS.forEach(function (b) { var s = slugify(b.name); counts[s] = (counts[s] || 0) + 1; });
    BANDS.forEach(function (b) {
      var s = slugify(b.name);
      if (counts[s] > 1) s = s + "-" + slugify(b.country);
      var base = s, n = 2;
      while (bySlug[s]) { s = base + "-" + (b.year || n); n++; }
      slugOf.set(b, s); bySlug[s] = b;
    });
  })();
  /* Slugs antigos das bandas duplicadas mescladas na auditoria de
     2026-12-22 continuam resolvendo para a ficha unificada. */
  [["almora-turquia", "Almôra", "Turquia"], ["almora-turquia-2001", "Almôra", "Turquia"],
   ["haji-s-kitchen-estados-unidos", "Haji's Kitchen", "Estados Unidos"],
   ["haji-s-kitchen-estados-unidos-1993", "Haji's Kitchen", "Estados Unidos"],
   ["dead-brain-cells", "D.B.C.", "Canadá"],
   ["kublai-khan", "Kublai Khan TX", "Estados Unidos"]].forEach(function (a) {
    var b = BANDS.filter(function (x) { return x.name === a[1] && x.country === a[2]; })[0];
    if (b && !bySlug[a[0]]) bySlug[a[0]] = b;
  });
  var countries = Array.from(new Set(BANDS.map(function (b) { return b.country; })))
    .sort(function (a, b) { return a.localeCompare(b, "pt-BR"); });
  var countryBySlug = {};
  countries.forEach(function (c) { countryBySlug[slugify(c)] = c; });

  /* ---------- Armazenamento local (sem cadastro) ----------
     Favoritos e caches persistem em localStorage com chaves próprias
     do Portal Metal. Se o navegador bloquear (modo privado, cota),
     cai para memória e a área de favoritos avisa honestamente. */
  var storageOk = true;
  function lsGet(key) {
    try {
      var raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (err) { storageOk = false; return null; }
  }
  function lsSet(key, value) {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (err) { storageOk = false; return false; }
  }
  function persistCache(key, map, maxEntries) {
    var entries = Array.from(map.entries()).filter(function (e) { return e[1]; });
    if (entries.length > maxEntries) entries = entries.slice(entries.length - maxEntries);
    if (!lsSet(key, Object.fromEntries(entries))) {
      /* cota cheia: tenta de novo guardando só a metade mais recente */
      lsSet(key, Object.fromEntries(entries.slice(Math.ceil(entries.length / 2))));
    }
  }
  function hydrateCache(key, map) {
    var saved = lsGet(key);
    if (!saved || typeof saved !== "object") return;
    Object.keys(saved).forEach(function (k) { if (saved[k]) map.set(k, saved[k]); });
  }

  /* ---------- Favoritos (salvos neste navegador) ---------- */
  var FAV_KEY = "portal-metal:favoritos:v1";
  var favBands = new Set(), favAlbums = new Set();
  (function loadFavs() {
    var saved = lsGet(FAV_KEY);
    if (!saved) return;
    (saved.bands || []).forEach(function (s) { if (bySlug[s]) favBands.add(s); });
    (saved.albums || []).forEach(function (k) {
      var parts = String(k).split("|");
      if (parts.length >= 2 && bySlug[parts[0]] && parts[1]) favAlbums.add(k);
    });
  })();
  function saveFavs() {
    lsSet(FAV_KEY, { bands: Array.from(favBands), albums: Array.from(favAlbums) });
  }
  function favKey(b) { return slugOf.get(b); }
  function renderFavs() {
    var box = document.getElementById("fav-list");
    if (!box) return;
    var items = [];
    favBands.forEach(function (s) {
      var b = bySlug[s]; if (!b) return;
      items.push('<li><button type="button" class="fav-open" data-slug="' + esc(s) + '">' + flag(CODES[b.country]) + " " + esc(b.name) + "</button>" +
        '<button type="button" class="fav-del" data-fav-band="' + esc(s) + '" aria-label="Remover ' + esc(b.name) + ' dos favoritos">✕</button></li>');
    });
    favAlbums.forEach(function (k) {
      var parts = k.split("|"), b = bySlug[parts[0]];
      if (!b) return;
      items.push('<li><button type="button" class="fav-open" data-slug="' + esc(parts[0]) + '" data-album="' + esc(parts[1]) + '">💿 ' + esc(b.name) + " — " + esc(parts[1]) + "</button>" +
        '<button type="button" class="fav-del" data-fav-album="' + esc(k) + '" aria-label="Remover álbum dos favoritos">✕</button></li>');
    });
    var warn = storageOk ? ""
      : '<p class="bnote fav-warn">Este navegador bloqueou o armazenamento local: os favoritos valem só até fechar ou recarregar a página.</p>';
    box.innerHTML = (items.length
      ? '<p class="bnote">' + favBands.size + " banda(s) · " + favAlbums.size +
        " álbum(ns) — salvos neste navegador, sem cadastro.</p>" +
        '<ul class="fav-ul">' + items.join("") + "</ul>"
      : '<p class="bnote">Nenhum favorito ainda — toque em ★ numa ficha ou num resultado de busca. Fica salvo neste navegador, sem cadastro.</p>') + warn;
  }
  document.addEventListener("click", function (e) {
    var open = e.target.closest(".fav-open");
    if (open) { openBandRoute(bySlug[open.getAttribute("data-slug")], open.getAttribute("data-album")); return; }
    var delB = e.target.closest("[data-fav-band]");
    if (delB) { favBands.delete(delB.getAttribute("data-fav-band")); saveFavs(); renderFavs(); syncFavButtons(); return; }
    var delA = e.target.closest("[data-fav-album]");
    if (delA) { favAlbums.delete(delA.getAttribute("data-fav-album")); saveFavs(); renderFavs(); syncFavButtons(); }
  });
  function syncFavButtons() {
    document.querySelectorAll("[data-fav-toggle]").forEach(function (btn) {
      var on = favBands.has(btn.getAttribute("data-fav-toggle"));
      btn.textContent = on ? "★ Favoritada" : "☆ Favoritar";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-fav-album-toggle]").forEach(function (btn) {
      var on = favAlbums.has(btn.getAttribute("data-fav-album-toggle"));
      btn.textContent = on ? "★" : "☆";
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-fav-toggle]");
    if (t) {
      var s = t.getAttribute("data-fav-toggle");
      if (favBands.has(s)) favBands.delete(s); else favBands.add(s);
      saveFavs(); renderFavs(); syncFavButtons(); return;
    }
    var a = e.target.closest("[data-fav-album-toggle]");
    if (a) {
      var k = a.getAttribute("data-fav-album-toggle");
      if (favAlbums.has(k)) favAlbums.delete(k); else favAlbums.add(k);
      saveFavs(); renderFavs(); syncFavButtons();
    }
  });

  /* ---------- Copiar link limpo da ficha ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-copy-link]");
    if (!btn) return;
    var url = "https://metalsite.github.io/portal-metal/banda/" + btn.getAttribute("data-copy-link");
    var status = btn.parentElement ? btn.parentElement.querySelector(".bm-copy-status") : null;
    function done(ok) {
      btn.textContent = ok ? "Link copiado!" : "Copiar link";
      if (status) status.textContent = ok ? url
        : "A área de transferência foi bloqueada neste navegador — copie manualmente: " + url;
      if (ok) setTimeout(function () { btn.textContent = "Copiar link"; }, 2500);
    }
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = url;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand("copy");
        ta.remove();
        done(!!ok);
      } catch (err) { done(false); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { done(true); }, fallback);
    } else fallback();
  });

  /* ---------- Histórico do player (persistido pelo player.js) ---------- */
  function renderHistory(list) {
    var box = document.getElementById("history-list");
    if (!box || !list || !list.length) return;
    box.innerHTML = '<ul class="hist-ul">' + list.map(function (h) { return "<li>" + esc(h) + "</li>"; }).join("") + "</ul>";
  }
  document.addEventListener("portalmetal:history", function (e) { renderHistory(e.detail); });
  if (window.PortalMetalPlayer) renderHistory(window.PortalMetalPlayer.historico());

  /* ---------- Metadados dinâmicos + JSON-LD ---------- */
  var baseTitle = document.title;
  var metaDesc = document.querySelector('meta[name="description"]');
  var baseDesc = metaDesc ? metaDesc.getAttribute("content") : "";
  function setMeta(title, desc, band) {
    document.title = title;
    if (metaDesc) metaDesc.setAttribute("content", desc);
    var ld = document.getElementById("ld-json");
    if (ld) {
      var graph = [{ "@type": "WebSite", name: "Portal Metal", url: "https://metalsite.github.io/portal-metal/", inLanguage: "pt-BR" }];
      if (band) graph.push({
        "@type": "MusicGroup", name: band.name,
        genre: genresOf(band).map(function (g) { return g.label; }),
        foundingLocation: { "@type": "Place", name: (band.region ? band.region + ", " : "") + band.country },
        foundingDate: band.year ? String(band.year) : undefined,
        url: "https://metalsite.github.io/portal-metal/banda/" + slugOf.get(band)
      });
      ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    }
  }

  /* ---------- Ficha enriquecida ---------- */
  var currentBand = null, pendingAlbum = null, routing = false;
  var wikiCache = new Map(), coverCache = new Map();
  var WIKI_CACHE_KEY = "portal-metal:cache-wikipedia:v1";
  var COVER_CACHE_KEY = "portal-metal:cache-capas:v1";
  hydrateCache(WIKI_CACHE_KEY, wikiCache);
  hydrateCache(COVER_CACHE_KEY, coverCache);

  function openBandRoute(b, albumTitle) {
    if (!b) return;
    pendingAlbum = albumTitle || null;
    var target = "#/banda/" + slugOf.get(b) + (albumTitle ? "/" + slugify(albumTitle) : "");
    if (location.hash === target) { showBand(b); }
    else location.hash = target;
  }
  function showBand(b) {
    currentBand = b;
    window.PortalMetalContinentes.abrirBanda(b.name, b.country);
    /* abrirBanda pode aguardar a discografia; enriquece quando o modal abrir */
    var tries = 0;
    (function wait() {
      var modal = document.getElementById("band-modal");
      var nameEl = document.getElementById("bm-name");
      if (modal && !modal.hidden && nameEl && norm(nameEl.textContent).indexOf(norm(b.name)) >= 0) { enrich(b); return; }
      if (++tries < 60) setTimeout(wait, 100);
    })();
  }
  function enrich(b) {
    var gs = genresOf(b);
    setMeta(b.name + " — " + b.country + " | Portal Metal",
      b.name + ": banda de " + (gs.map(function (g) { return g.label; }).join(", ") || "metal") +
      " de " + (b.region ? b.region + ", " : "") + b.country + (b.year ? ", formada em " + b.year : "") +
      ". Discografia de estúdio, full albums e videoclipes oficiais no Portal Metal.", b);
    var crumbs = document.getElementById("bm-crumbs");
    if (crumbs) crumbs.innerHTML =
      '<a href="#inicio">Portal Metal</a> › <a href="#/pais/' + slugify(b.country) + '">' + esc(b.country) + "</a>" +
      (gs[0] ? ' › <a href="#/genero/' + gs[0].slug + '">' + esc(gs[0].label) + "</a>" : "") +
      " › <span aria-current=\"page\">" + esc(b.name) + "</span>";
    var actions = document.getElementById("bm-actions");
    if (actions) actions.innerHTML =
      '<button type="button" class="btn btn-ghost bm-fav" data-fav-toggle="' + esc(slugOf.get(b)) + '" aria-pressed="false">☆ Favoritar</button>' +
      '<button type="button" class="btn btn-ghost" data-copy-link="' + esc(slugOf.get(b)) + '">Copiar link</button>' +
      '<span class="bm-permalink">Endereço permanente: <code>portal-metal/banda/' + esc(slugOf.get(b)) + "</code></span>" +
      '<span class="bm-copy-status" role="status" aria-live="polite"></span>';
    syncFavButtons();
    renderRelated(b);
    enhanceAlbums(b);
    loadWiki(b);
    if (pendingAlbum) {
      var title = pendingAlbum; pendingAlbum = null;
      setTimeout(function () { highlightAlbum(title); }, 350);
    }
  }
  function highlightAlbum(title) {
    var items = document.querySelectorAll("#bm-video .disco-list li");
    for (var i = 0; i < items.length; i++) {
      var t = items[i].querySelector(".disco-title");
      if (t && norm(t.textContent) === norm(title)) {
        items[i].classList.add("album-highlight");
        openAlbumDetail(items[i]); /* abre o detalhe e rola até ele */
        return;
      }
    }
  }
  function renderRelated(b) {
    var box = document.getElementById("bm-related");
    if (!box) return;
    var myGenres = genresOf(b).map(function (g) { return g.slug; });
    var scored = BANDS.filter(function (x) { return x !== b; }).map(function (x) {
      var shared = genresOf(x).filter(function (g) { return myGenres.indexOf(g.slug) >= 0; }).length;
      var score = (x.country === b.country ? 2 : 0) + shared * 2 + (x.region && x.region === b.region ? 1 : 0);
      return { b: x, score: score, shared: shared };
    }).filter(function (s) { return s.score > 0; })
      .sort(function (a, c) { return c.score - a.score || a.b.name.localeCompare(c.b.name, "pt-BR"); })
      .slice(0, 8);
    box.innerHTML = '<p class="clip-title">Bandas relacionadas</p><div class="related-row">' +
      scored.map(function (s) {
        return '<button type="button" class="related-chip" data-related="' + esc(slugOf.get(s.b)) + '">' +
          flag(CODES[s.b.country]) + " " + esc(s.b.name) +
          "<small>" + esc(s.b.country) + (s.b.year ? " · " + s.b.year : "") + "</small></button>";
      }).join("") + "</div>";
    box.querySelectorAll("[data-related]").forEach(function (btn) {
      btn.addEventListener("click", function () { openBandRoute(bySlug[btn.getAttribute("data-related")]); });
    });
  }

  /* Capas sob demanda: MusicBrainz + Cover Art Archive, fila
     sequencial respeitando o limite da API, só para cartões visíveis. */
  var coverQueue = [], coverBusy = false, currentCoverObserver = null;
  function queueCover(job) { coverQueue.push(job); pumpCovers(); }
  function pumpCovers() {
    if (coverBusy || !coverQueue.length) return;
    coverBusy = true;
    var job = coverQueue.shift();
    job().catch(function () {}).then(function () {
      setTimeout(function () { coverBusy = false; pumpCovers(); }, 1100);
    });
  }
  /* Capas confirmadas na fonte (MusicBrainz + Cover Art Archive,
     conferidas em 2026-12-22: cada front-250 respondeu 200 com a
     capa oficial do álbum). Entram direto, sem depender da busca ao
     vivo — que o MusicBrainz derruba com 503 "server busy" em
     janelas de sobrecarga, o que apagava a discografia inteira do
     Fear Factory. Só IDs verificados entram neste mapa. */
  /* Capas locais prioritárias: arquivos do próprio site, antes de
     qualquer busca externa. A fonte externa (Cover Art Archive)
     limita o navegador e já deixou a discografia do Fear Factory
     0/10 mesmo com as URLs respondendo 200 — capa verificada uma
     vez não pode depender da rede de novo. Front oficial da edição
     original, conferidas visualmente em 2026-12-23. */
  var COVER_LOCAL = {
    "fear factory|soul of a new machine": "assets/img/capas/fear-factory-soul-of-a-new-machine.jpg",
    "fear factory|demanufacture": "assets/img/capas/fear-factory-demanufacture.jpg",
    "fear factory|obsolete": "assets/img/capas/fear-factory-obsolete.jpg",
    "fear factory|digimortal": "assets/img/capas/fear-factory-digimortal.jpg",
    "fear factory|archetype": "assets/img/capas/fear-factory-archetype.jpg",
    "fear factory|transgression": "assets/img/capas/fear-factory-transgression.jpg",
    "fear factory|mechanize": "assets/img/capas/fear-factory-mechanize.jpg",
    "fear factory|the industrialist": "assets/img/capas/fear-factory-the-industrialist.jpg",
    "fear factory|genexus": "assets/img/capas/fear-factory-genexus.jpg",
    "fear factory|aggression continuum": "assets/img/capas/fear-factory-aggression-continuum.jpg"
  };
  var COVER_KNOWN = {
    "fear factory|soul of a new machine": "791d8cb4-a819-36b4-8f88-fe488fbec4e6",
    "fear factory|demanufacture": "bb54def1-20ed-3970-a51e-32f03be5a397",
    "fear factory|obsolete": "c24fea88-b29e-307f-b453-09870cb9322f",
    "fear factory|digimortal": "0fc656d4-474d-3f36-90af-084f3f689b65",
    "fear factory|archetype": "8afdf2bc-345f-384d-a483-d5a05146f8a1",
    "fear factory|transgression": "f563f87b-69e6-30ac-bb62-cf48e47f580b",
    "fear factory|mechanize": "3a6c3bb4-60f5-4840-8809-13cfc0e8cca8",
    "fear factory|the industrialist": "563fd1ed-5f0c-4e3b-b84d-ac8a07703a7e",
    "fear factory|genexus": "ce3fe3e8-8d76-4ab9-bbc2-af8e00afefab",
    "fear factory|aggression continuum": "5ddffd10-2908-4915-88e4-2edbfdf29e4c"
  };
  /* Edições verificadas como candidatas de reserva (front-250
     respondeu 200 image/jpeg e a capa foi conferida visualmente
     em 2026-12-23): ao vivo, Transgression e Mechanize caíam no
     selo "capa não localizada" mesmo com o release-group certo —
     a imagem do nó do Archive.org falhou uma vez no navegador e,
     com uma única candidata, a falha transitória virava selo
     definitivo. Com a edição original (US 2005 / US 2010) e uma
     segunda edição na cadeia, uma falha isolada não apaga a capa. */
  var COVER_KNOWN_RELEASES = {
    "fear factory|transgression": ["3c030cfd-a6d4-49b8-a9cc-ab2b3802e039"],
    "fear factory|mechanize": ["245deee8-21a2-4065-b441-977e7ab91868",
                               "8af4fad7-f452-48c7-8e4a-7ada84f1ad64"]
  };
  /* Chave insensível a acento, caixa, pontuação e espaços:
     "Kill ’Em All" casa com "Kill 'Em All", "…And Justice for All"
     com "And Justice for All", "T.N.T." com "TNT". */
  function coverKey(s) { return norm(s).replace(/[^a-z0-9]+/g, ""); }
  /* Título sem sufixos de edição (remaster, deluxe etc.), para a
     reedição casar com o álbum da ficha sem aceitar outro disco. */
  function titleCore(s) {
    var t = norm(s)
      .replace(/[\(\[][^\)\]]*(remaster|deluxe|expanded|anniversary|bonus|edition|reissue|special|limited|digipak)[^\)\]]*[\)\]]/g, " ")
      .replace(/\s+-\s+[^-]*(remaster|deluxe|expanded|anniversary|bonus|edition|reissue)[^-]*$/, " ");
    return coverKey(t);
  }
  function artistKey(s) { return coverKey(String(s || "").replace(/^the\s+/i, "")); }
  function rgCover(id) {
    return { id: id, small: "https://coverartarchive.org/release-group/" + id + "/front-250",
             large: "https://coverartarchive.org/release-group/" + id + "/front-500" };
  }
  function coverResult(candidates) {
    if (!candidates.length) return null;
    return { id: candidates[0].id, small: candidates[0].small, large: candidates[0].large, candidates: candidates };
  }
  /* MusicBrainz sob sobrecarga responde 429/503 ("server busy",
     busca derrubada) e a rede pode falhar: isso é transitório, não
     "capa inexistente". Tenta de novo com espera crescente
     (respeitando Retry-After quando legível) e, se persistir,
     devolve {transient:true} para quem chamou reagendar — sem
     cachear o negativo. */
  function mbFetch(url, attempt) {
    attempt = attempt || 0;
    /* Sem teto, uma busca pendurada nunca resolve, a fila
       sequencial para nela e TODAS as capas seguintes ficam em
       "capa sob demanda…". 12s e vira transitório com retry. */
    var opts = {};
    if ("AbortController" in window) {
      var ctrl = new AbortController();
      opts.signal = ctrl.signal;
      setTimeout(function () { try { ctrl.abort(); } catch (err) {} }, 12000);
    }
    return fetch(url, opts).then(function (r) {
      if (r.ok) return r.json().then(function (data) { return { data: data }; });
      if ((r.status === 429 || r.status >= 500) && attempt < 2) {
        var wait = 2000 * (attempt + 1);
        var retryAfter = Number(r.headers && r.headers.get("Retry-After"));
        if (retryAfter > 0) wait = Math.min(retryAfter * 1000, 10000);
        return new Promise(function (res) { setTimeout(res, wait); })
          .then(function () { return mbFetch(url, attempt + 1); });
      }
      if (r.status === 429 || r.status >= 500) return { transient: true };
      return { data: null };
    }).catch(function () {
      if (attempt < 2) {
        return new Promise(function (res) { setTimeout(res, 2000 * (attempt + 1)); })
          .then(function () { return mbFetch(url, attempt + 1); });
      }
      return { transient: true };
    });
  }
  function fetchCover(band, album, year) {
    if (liteOn()) return Promise.resolve(null); /* modo leve não busca capa */
    var key = norm(band) + "|" + norm(album);
    if (COVER_LOCAL[key] || COVER_KNOWN[key]) {
      var known = [];
      if (COVER_LOCAL[key]) {
        known.push({ id: "local:" + key, release: true,
                     small: COVER_LOCAL[key], large: COVER_LOCAL[key] });
      }
      if (COVER_KNOWN[key]) known.push(rgCover(COVER_KNOWN[key]));
      known = known.concat((COVER_KNOWN_RELEASES[key] || []).map(function (id) {
        return { id: id, release: true,
                 small: "https://coverartarchive.org/release/" + id + "/front-250",
                 large: "https://coverartarchive.org/release/" + id + "/front-500" };
      }));
      return Promise.resolve(coverResult(known));
    }
    if (coverCache.has(key)) {
      var cached = coverCache.get(key);
      if (cached && !cached.candidates) cached = coverResult([cached]);
      return Promise.resolve(cached);
    }
    var q = 'artist:"' + band.replace(/"/g, "") + '" AND releasegroup:"' + album.replace(/"/g, "") + '"';
    return mbFetch("https://musicbrainz.org/ws/2/release-group/?query=" + encodeURIComponent(q) + "&fmt=json&limit=25")
      .then(function (res) {
        if (res.transient) return { transient: true }; /* não cacheia: tenta de novo depois */
        var hits = [];
        if (res.data && res.data["release-groups"]) {
          hits = res.data["release-groups"].filter(function (rg) {
            var artist = (rg["artist-credit"] || []).map(function (c) {
              return (c.name || (c.artist && c.artist.name) || "") + (c.joinphrase || " ");
            }).join(" ");
            return titleCore(rg.title) === titleCore(album) &&
              artistKey(artist).indexOf(artistKey(band)) >= 0;
          }).map(function (rg) {
            var secondary = rg["secondary-types"] || [];
            var score = (rg.score || 0) / 100;
            if (rg["primary-type"] === "Album") score += 3;
            if (!secondary.length) score += 2;
            else if (secondary.some(function (t) { return /compilation|live|remix|soundtrack|interview|demo|spokenword/i.test(t); })) score -= 3;
            if (year && rg["first-release-date"] && Number(rg["first-release-date"].slice(0, 4)) === Number(year)) score += 3;
            if (norm(rg.title) === norm(album)) score += 2;
            return { rg: rg, score: score };
          }).sort(function (a, b) { return b.score - a.score; });
        }
        var seen = {}, candidates = [];
        hits.forEach(function (h) {
          if (!seen[h.rg.id] && candidates.length < 4) { seen[h.rg.id] = 1; candidates.push(rgCover(h.rg.id)); }
        });
        var result = coverResult(candidates);
        coverCache.set(key, result);
        if (result) persistCache(COVER_CACHE_KEY, coverCache, 300);
        return result;
      });
  }
  /* Release-group sem front no Cover Art Archive: a arte pode
     existir só numa edição específica. Busca as releases do grupo
     marcadas com capa frontal e devolve essas candidatas (edição
     mais antiga primeiro). */
  function fetchReleaseCovers(rgId) {
    return mbFetch("https://musicbrainz.org/ws/2/release/?release-group=" + encodeURIComponent(rgId) + "&fmt=json&limit=25")
      .then(function (res) {
        if (res.transient) return { transient: true };
        var releases = (res.data && res.data.releases) || [];
        return releases.filter(function (r) {
          return r["cover-art-archive"] && r["cover-art-archive"].front;
        }).sort(function (a, b) { return String(a.date || "9999").localeCompare(String(b.date || "9999")); })
          .slice(0, 4).map(function (r) {
            return { id: r.id, release: true,
                     small: "https://coverartarchive.org/release/" + r.id + "/front-250",
                     large: "https://coverartarchive.org/release/" + r.id + "/front-500" };
          });
      });
  }
  function coverPlaceholder(li, b) {
    var title = li.getAttribute("data-album-title") || "";
    var yearEl = li.querySelector(".disco-year");
    return '<span class="cover-ph"><b>' + esc(title) + "</b><small>" + esc(yearEl ? yearEl.textContent : "") +
      '</small><small class="cover-state">' +
      (liteOn() ? "modo leve: capa desligada" : "capa sob demanda…") + "</small></span>";
  }
  /* Capa local ou já confirmada na fonte não depende de rede
     externa nem de rolagem: carrega direto ao abrir a ficha. */
  function isKnownCover(b, li) {
    var key = norm(b.name) + "|" + norm(li.getAttribute("data-album-title") || "");
    return !!(COVER_LOCAL[key] || COVER_KNOWN[key]);
  }
  function observeCovers(b) {
    if (currentCoverObserver) { currentCoverObserver.disconnect(); currentCoverObserver = null; }
    if (liteOn()) return; /* modo leve: nenhuma capa é buscada */
    var list = document.querySelector("#bm-video .disco-list");
    if (!list) return;
    var pending = Array.from(list.querySelectorAll("li")).filter(function (li) {
      var box = li.querySelector(".album-cover");
      return box && !box.getAttribute("data-cover-done") && !box.querySelector("img");
    });
    /* Locais/conhecidas: imediato, sem IntersectionObserver e sem
       entrar na fila sequencial da API externa. Era esse o caminho
       que deixava o Fear Factory em "capa sob demanda…" para
       sempre mesmo com os arquivos publicados no próprio site. */
    var external = [];
    pending.forEach(function (li) {
      if (isKnownCover(b, li)) loadCoverInto(li, b);
      else external.push(li);
    });
    if (!external.length) return;
    if (!("IntersectionObserver" in window)) {
      external.forEach(function (li) { loadCoverInto(li, b); });
      return;
    }
    /* A ficha rola dentro de .band-sheet (overflow:auto), não na
       janela: o observer precisa desse contêiner como raiz, senão
       o disparo depende do recorte da viewport e pode não vir. */
    var sheet = document.querySelector(".band-sheet");
    currentCoverObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        currentCoverObserver.unobserve(en.target);
        loadCoverInto(en.target, b);
      });
    }, { root: sheet || null, rootMargin: "200px" });
    external.forEach(function (li) { currentCoverObserver.observe(li); });
    /* Rede de segurança: se o observer não disparar (navegador,
       contêiner, cache), os cartões já dentro da área visível da
       ficha carregam mesmo assim — nunca ficam presos no
       placeholder esperando uma rolagem que já aconteceu. */
    setTimeout(function () {
      external.forEach(function (li) {
        var box = li.querySelector(".album-cover");
        if (!box || box.getAttribute("data-cover-done") || box.querySelector("img")) return;
        if (!document.body.contains(li) || liteOn()) return;
        var r = li.getBoundingClientRect();
        if (r.bottom > -200 && r.top < window.innerHeight + 200) {
          if (currentCoverObserver) currentCoverObserver.unobserve(li);
          loadCoverInto(li, b);
        }
      });
    }, 1200);
  }
  /* Alternar o modo leve com a ficha aberta: volta aos placeholders
     (sem apagar dados) e, ao desligar, as capas voltam sob demanda,
     reaproveitando o cache já guardado neste navegador. */
  function resetCovers(b) {
    document.querySelectorAll(".album-detail").forEach(function (d) { d.remove(); });
    document.querySelectorAll("#bm-video .disco-list li").forEach(function (li) {
      var box = li.querySelector(".album-cover");
      if (!box) return;
      box.setAttribute("aria-expanded", "false");
      box.removeAttribute("data-cover-done");
      box.innerHTML = coverPlaceholder(li, b);
    });
  }
  function enhanceAlbums(b) {
    var list = document.querySelector("#bm-video .disco-list");
    if (!list) return;
    list.classList.add("album-grid");
    list.querySelectorAll("li").forEach(function (li) {
      if (li.querySelector(".album-cover")) return;
      var titleEl = li.querySelector(".disco-title");
      if (!titleEl) return;
      var title = titleEl.textContent;
      li.setAttribute("data-album-title", title);
      var cover = document.createElement("button");
      cover.type = "button"; cover.className = "album-cover";
      cover.setAttribute("aria-label", "Abrir os detalhes do álbum " + title + ", de " + b.name + ", e ir para as faixas e o full album");
      cover.setAttribute("aria-expanded", "false");
      cover.innerHTML = coverPlaceholder(li, b);
      li.insertBefore(cover, li.firstChild);
      cover.addEventListener("click", function () { openAlbumDetail(li); });
      var fav = document.createElement("button");
      fav.type = "button"; fav.className = "album-fav";
      fav.setAttribute("data-fav-album-toggle", slugOf.get(b) + "|" + title);
      fav.setAttribute("aria-label", "Favoritar o álbum " + title);
      fav.setAttribute("aria-pressed", "false"); fav.textContent = "☆";
      li.appendChild(fav);
    });
    observeCovers(b);
    syncFavButtons();
  }
  function albumYear(li) {
    var el = li.querySelector(".disco-year");
    var y = el ? parseInt(el.textContent, 10) : NaN;
    return isNaN(y) ? null : y;
  }
  /* Fonte ocupada não é capa inexistente: reagenda com espera maior
     e, se esgotar, deixa o cartão pronto para tentar de novo ao
     reabrir a ficha — nunca grava o selo definitivo por erro
     transitório. */
  function coverTransient(li, b, round) {
    var box = li.querySelector(".album-cover");
    if (!box) return;
    var state = box.querySelector(".cover-state");
    if (round < 2) {
      if (state) state.textContent = "fontes ocupadas — buscando a capa de novo…";
      setTimeout(function () {
        if (!document.body.contains(li) || liteOn()) return;
        box.removeAttribute("data-cover-done");
        loadCoverInto(li, b, round + 1);
      }, 8000 * (round + 1));
    } else {
      if (state) state.textContent = "fontes ocupadas no momento — a capa tenta de novo ao reabrir a ficha";
      box.removeAttribute("data-cover-done");
    }
  }
  /* Tenta cada candidata em ordem: release-groups ranqueados e, se
     nenhum tiver front, as edições do melhor grupo com capa. Só
     depois de esgotar tudo entra o selo honesto. */
  function tryCoverCandidates(li, b, title, candidates, index, triedReleases, round) {
    var box = li.querySelector(".album-cover");
    if (!box || !document.body.contains(li) || liteOn()) return;
    if (index >= candidates.length) {
      var rg = candidates.filter(function (c) { return !c.release; })[0];
      if (rg && !triedReleases) {
        queueCover(function () {
          if (liteOn()) return Promise.resolve();
          return fetchReleaseCovers(rg.id).then(function (releases) {
            if (!document.body.contains(li) || liteOn()) return;
            if (releases && releases.transient) { coverTransient(li, b, round); return; }
            if (releases && releases.length) tryCoverCandidates(li, b, title, releases, 0, true, round);
            else if (round < 1) coverTransient(li, b, round); /* falha de imagem pode ser transitória: tenta outra rodada antes do selo */
            else markNoCover(box);
          });
        });
      } else if (round < 1 && candidates.length) coverTransient(li, b, round);
      else markNoCover(box);
      return;
    }
    var candidate = candidates[index];
    var img = document.createElement("img");
    /* NUNCA "lazy" aqui: a imagem nasce fora do documento e só
       entra no cartão depois do onload — imagem lazy destacada
       nunca entra na viewport, o navegador adia o download para
       sempre e o cartão fica em "capa sob demanda…" (era o bug,
       inclusive com capa local). Quem decide quando buscar é o
       gatilho acima; decidido, carrega já. */
    img.loading = "eager"; img.decoding = "async";
    img.alt = "Capa do álbum " + title + ", de " + b.name;
    var settled = false;
    /* Rede pendurada não pode travar o cartão para sempre: sem
       load nem erro em 15s, segue para a próxima candidata. */
    var timer = setTimeout(function () {
      if (settled) return;
      settled = true;
      tryCoverCandidates(li, b, title, candidates, index + 1, triedReleases, round);
    }, 15000);
    img.onload = function () {
      if (settled) return;
      settled = true; clearTimeout(timer);
      if (!document.body.contains(li) || liteOn()) return;
      li.setAttribute("data-cover-large", candidate.large);
      li.setAttribute("data-cover-small", candidate.small);
      box.innerHTML = ""; box.appendChild(img);
      var key = norm(b.name) + "|" + norm(title);
      coverCache.set(key, coverResult([candidate].concat(candidates.filter(function (c) { return c !== candidate; }))));
      persistCache(COVER_CACHE_KEY, coverCache, 300);
    };
    img.onerror = function () {
      if (settled) return;
      settled = true; clearTimeout(timer);
      tryCoverCandidates(li, b, title, candidates, index + 1, triedReleases, round);
    };
    img.src = candidate.small;
  }
  function loadCoverInto(li, b, round) {
    round = round || 0;
    var title = li.getAttribute("data-album-title");
    var box = li.querySelector(".album-cover");
    if (!box || box.getAttribute("data-cover-done") || liteOn()) return;
    box.setAttribute("data-cover-done", "1");
    function run() {
      if (liteOn()) return Promise.resolve(); /* ligado com a fila andando: não busca */
      return fetchCover(b.name, title, albumYear(li)).then(function (cover) {
        if (!document.body.contains(li) || liteOn()) return;
        if (cover && cover.transient) { coverTransient(li, b, round); return; }
        if (cover) tryCoverCandidates(li, b, title, cover.candidates || [cover], 0, false, round);
        else markNoCover(box);
      });
    }
    /* Local/conhecida não usa a API: fora da fila sequencial (que
       espera 1,1s entre buscas externas e travava até capa do
       próprio site atrás de buscas de outra banda). */
    if (isKnownCover(b, li)) run().catch(function () {});
    else queueCover(run);
  }
  function markNoCover(box) {
    var state = box.querySelector(".cover-state");
    if (state) state.textContent = "capa não localizada nas fontes";
    else if (!box.querySelector("img")) box.innerHTML = '<span class="cover-ph"><small class="cover-state">capa não localizada nas fontes</small></span>';
  }
  /* Clicar na capa (carregada ou placeholder) abre o detalhe do
     álbum e desce até ele — onde ficam o botão/player de full album
     e a tracklist quando cadastrada — com foco no título. Não
     inicia reprodução: tocar continua sendo o clique no play. */
  function scrollToAlbumDetail(li, detail) {
    var heading = detail.querySelector("h4");
    if (heading) {
      heading.setAttribute("tabindex", "-1");
      try { heading.focus({ preventScroll: true }); } catch (err) { heading.focus(); }
    }
    var behavior = scrollBehavior();
    requestAnimationFrame(function () {
      li.scrollIntoView({ behavior: behavior, block: "start" });
    });
  }
  function openAlbumDetail(li) {
    var existing = li.querySelector(".album-detail");
    if (existing) { scrollToAlbumDetail(li, existing); return; }
    document.querySelectorAll(".album-detail").forEach(function (d) { d.remove(); });
    document.querySelectorAll(".album-cover[aria-expanded='true']").forEach(function (c) {
      c.setAttribute("aria-expanded", "false");
    });
    var b = currentBand; if (!b) return;
    var title = li.getAttribute("data-album-title") || "";
    var year = (li.querySelector(".disco-year") || {}).textContent || "";
    var label = (li.querySelector(".disco-label") || {}).textContent || "";
    var large = liteOn() ? null : li.getAttribute("data-cover-large");
    var small = liteOn() ? null : li.getAttribute("data-cover-small");
    var detail = document.createElement("div");
    detail.className = "album-detail";
    detail.innerHTML =
      "<div><h4>" + esc(b.name) + " — " + esc(title) + "</h4>" +
      "<p>Álbum de estúdio" + (year ? " · " + esc(year) : "") + (label ? " · " + esc(label) : " · gravadora não informada na base") + "</p>" +
      '<p class="bnote">Use o botão “▶ full album” neste cartão para assistir ao disco completo incorporado. Tracklist detalhada ainda não cadastrada para este álbum na base — nada foi inventado.' +
      (liteOn() ? " Capa desligada no modo leve." : "") + "</p>" +
      '<button type="button" class="btn btn-ghost" data-fav-album-toggle="' + esc(slugOf.get(b) + "|" + title) + '" aria-pressed="false" aria-label="Favoritar o álbum ' + esc(title) + '">☆</button> Favoritar álbum</div>';
    li.appendChild(detail);
    var coverBtn = li.querySelector(".album-cover");
    if (coverBtn) coverBtn.setAttribute("aria-expanded", "true");
    syncFavButtons();
    scrollToAlbumDetail(li, detail);
    if (liteOn()) return;
    /* Capa ampliada com a mesma cadeia de candidatas do cartão:
       front-500, front-250, próximos release-groups e edições. */
    function showDetailCover(candidates, index, triedReleases) {
      if (!document.body.contains(detail) || liteOn()) return;
      if (index >= candidates.length) {
        var rg = candidates.filter(function (c) { return !c.release; })[0];
        if (rg && !triedReleases) {
          queueCover(function () {
            if (liteOn()) return Promise.resolve();
            return fetchReleaseCovers(rg.id).then(function (releases) {
              if (releases && releases.length) showDetailCover(releases, 0, true);
            });
          });
        }
        return;
      }
      var candidate = candidates[index];
      var img = document.createElement("img");
      img.loading = "eager"; img.decoding = "async"; /* destacada: lazy nunca carrega (ver tryCoverCandidates) */
      img.alt = "Capa ampliada do álbum " + title + ", de " + b.name;
      var triedSmall = false, settled = false;
      var timer = setTimeout(function () { img.onerror(); }, 15000);
      img.onload = function () {
        if (settled) return;
        settled = true; clearTimeout(timer);
        if (!document.body.contains(detail) || liteOn()) return;
        li.setAttribute("data-cover-large", candidate.large);
        li.setAttribute("data-cover-small", candidate.small);
        detail.insertBefore(img, detail.firstChild);
      };
      img.onerror = function () {
        if (settled) return;
        if (!triedSmall && candidate.small && img.src !== candidate.small) {
          triedSmall = true;
          clearTimeout(timer);
          timer = setTimeout(function () { img.onerror(); }, 15000);
          img.src = candidate.small;
        } else {
          settled = true; clearTimeout(timer);
          showDetailCover(candidates, index + 1, triedReleases);
        }
      };
      img.src = candidate.large;
    }
    if (large) showDetailCover([{ large: large, small: small }], 0, true);
    else queueCover(function () {
      if (liteOn()) return Promise.resolve();
      return fetchCover(b.name, title, albumYear(li)).then(function (cover) {
        if (!document.body.contains(detail) || liteOn()) return;
        if (cover && cover.transient) {
          /* fonte ocupada: uma nova tentativa com espera, sem selo */
          setTimeout(function () {
            if (!document.body.contains(detail) || liteOn()) return;
            queueCover(function () {
              return fetchCover(b.name, title, albumYear(li)).then(function (again) {
                if (again && !again.transient) showDetailCover(again.candidates || [again], 0, false);
              });
            });
          }, 8000);
          return;
        }
        if (cover) showDetailCover(cover.candidates || [cover], 0, false);
      });
    });
  }

  /* Biografia/foto da Wikipedia sob demanda, validada pelo contexto */
  function wikiQuery(lang, title) {
    var url = "https://" + lang + ".wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=extracts|pageimages|info" +
      "&exintro=1&explaintext=1&exsentences=6&pithumbsize=480&inprop=url&redirects=1&titles=" + encodeURIComponent(title);
    return fetch(url).then(function (r) { return r.ok ? r.json() : null; }).then(function (data) {
      if (!data || !data.query || !data.query.pages) return null;
      var page = Object.values(data.query.pages)[0];
      if (!page || page.missing !== undefined || !page.extract) return null;
      return page;
    }).catch(function () { return null; });
  }
  function wikiValid(b, page) {
    var text = norm(page.title + " " + page.extract);
    if (text.indexOf(norm(b.name)) < 0) return false;
    if (/desambiguacao|disambiguation|pode referir-se|may refer to/.test(text)) return false;
    return /(banda|band|grupo musical|metal|rock|musical group)/.test(text);
  }
  function renderLiteWiki() {
    var box = document.getElementById("bm-wiki");
    if (!box) return;
    box.innerHTML = '<p class="clip-title">História</p><p class="bnote">Modo leve ligado: foto e resumo biográfico da Wikipedia e capas dos álbuns estão desligados para economizar dados. Os dados locais da ficha, a discografia, os full albums e os clipes continuam aqui — desligue o modo leve no cabeçalho para ver o enriquecimento.</p>';
  }
  function loadWiki(b) {
    var box = document.getElementById("bm-wiki");
    if (!box) return;
    if (liteOn()) { renderLiteWiki(); return; }
    var key = slugOf.get(b);
    if (wikiCache.has(key)) { renderWiki(b, wikiCache.get(key)); return; }
    box.innerHTML = '<p class="clip-title">História</p><p class="bnote">Buscando resumo biográfico na Wikipedia…</p>';
    var attempts = [["pt", b.name], ["pt", b.name + " (banda)"], ["en", b.name + " (band)"], ["en", b.name]];
    (function next(i) {
      if (currentBand !== b) return;
      if (i >= attempts.length) { wikiCache.set(key, null); renderWiki(b, null); return; }
      wikiQuery(attempts[i][0], attempts[i][1]).then(function (page) {
        if (page && wikiValid(b, page)) {
          var info = { extract: page.extract, url: page.fullurl,
                       thumb: page.thumbnail ? page.thumbnail.source : null, lang: attempts[i][0] };
          wikiCache.set(key, info); persistCache(WIKI_CACHE_KEY, wikiCache, 60); renderWiki(b, info);
        } else next(i + 1);
      });
    })(0);
  }
  function renderWiki(b, info) {
    var box = document.getElementById("bm-wiki");
    if (!box || currentBand !== b) return;
    if (liteOn()) { renderLiteWiki(); return; }
    if (!info) {
      box.innerHTML = '<p class="clip-title">História</p><p class="bnote">Resumo biográfico e foto ainda não localizados com segurança na Wikipedia para esta banda — nenhum texto ou imagem genérica foi colocado no lugar. Formação, integrantes e trajetória entram na ficha conforme a curadoria confirma as fontes.</p>';
      return;
    }
    box.innerHTML = '<p class="clip-title">História</p><div class="wiki-box">' +
      (info.thumb ? '<img loading="lazy" decoding="async" alt="Foto de ' + esc(b.name) + ' (Wikipedia)" src="' + esc(info.thumb) + '" />' : "") +
      "<div><p>" + esc(info.extract) + '</p><p class="bnote">Fonte: <a href="' + esc(info.url) + '" target="_blank" rel="noopener">Wikipedia (' + info.lang.toUpperCase() + ")</a></p></div></div>";
  }

  /* Alternância do modo leve (pwa.js) com a ficha aberta: ligar
     corta o enriquecimento na hora; desligar restaura foto/biografia
     e capas sob demanda, sem recarregar a base. */
  window.addEventListener("portal-metal:modo-leve", function () {
    var modal = document.getElementById("band-modal");
    if (currentBand && modal && !modal.hidden) {
      if (liteOn()) {
        if (currentCoverObserver) { currentCoverObserver.disconnect(); currentCoverObserver = null; }
        coverQueue = [];
        resetCovers(currentBand);
        renderLiteWiki();
      } else {
        resetCovers(currentBand);
        observeCovers(currentBand);
        loadWiki(currentBand);
      }
    }
    if (advResults.length) renderAdvPage();
  });

  /* ---------- Roteamento ---------- */
  function closeBandRoute() {
    currentBand = null;
    if (window.PortalMetalContinentes.fecharBanda) window.PortalMetalContinentes.fecharBanda();
    setMeta(baseTitle, baseDesc, null);
  }
  function handleRoute() {
    var hash = location.hash || "";
    var m = /^#\/banda\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/.exec(hash);
    if (m) {
      var b = bySlug[m[1]];
      if (b) {
        if (m[2]) {
          var album = discoOf(b).filter(function (a) { return slugify(a[1]) === m[2]; })[0];
          pendingAlbum = album ? album[1] : null;
          if (!album && !window.PortalMetalDiscografia) {
            window.PortalMetalContinentes.garantirDiscografia().then(handleRoute);
          }
        }
        if (currentBand !== b || document.getElementById("band-modal").hidden) showBand(b);
        else if (pendingAlbum) { var t = pendingAlbum; pendingAlbum = null; highlightAlbum(t); }
        return;
      }
    }
    m = /^#\/genero\/([a-z0-9-]+)$/.exec(hash);
    if (m && genreBySlug(m[1])) {
      closeBandRoute();
      var g = genreBySlug(m[1]);
      setMeta(g.label + " | Portal Metal", g.hist, null);
      setAdvGenre(g.slug);
      document.getElementById("busca-avancada").scrollIntoView({ behavior: scrollBehavior() });
      runAdvanced();
      return;
    }
    m = /^#\/pais\/([a-z0-9-]+)$/.exec(hash);
    if (m && countryBySlug[m[1]]) {
      closeBandRoute();
      var c = countryBySlug[m[1]];
      var first = BANDS.filter(function (x) { return x.country === c; })[0];
      setMeta("Metal de " + c + " | Portal Metal",
        "Bandas de metal de " + c + " no Portal Metal, com fichas, discografias e full albums incorporados.", null);
      var qEl = document.getElementById("paises-q");
      if (qEl) qEl.value = "";
      window.PortalMetalContinentes.render("");
      document.getElementById("continentes").scrollIntoView({ behavior: scrollBehavior() });
      setTimeout(function () { window.PortalMetalContinentes.abrirPais(c, first.cont); }, 350);
      return;
    }
    if (hash.indexOf("#/") === 0) return;
    /* Âncoras de seção: fecha a ficha se estiver aberta */
    if (currentBand && !document.getElementById("band-modal").hidden) closeBandRoute();
  }
  window.addEventListener("hashchange", handleRoute);
  /* Cliques que abrem ficha fora das rotas (linhas de país, cenas)
     passam a atualizar a URL: observa a abertura do modal. */
  var modal = document.getElementById("band-modal");
  if (modal && window.MutationObserver) {
    new MutationObserver(function () {
      if (modal.hidden) return;
      var name = (document.getElementById("bm-name").textContent || "").trim();
      var country = (document.getElementById("bm-country").textContent || "").trim();
      var b = BANDS.filter(function (x) { return norm(x.name) === norm(name) && norm(x.country) === norm(country); })[0];
      if (b && currentBand !== b) {
        currentBand = b;
        var target = "#/banda/" + slugOf.get(b);
        if (location.hash !== target) history.replaceState(null, "", target);
        enrich(b);
      }
    }).observe(modal, { attributes: true, attributeFilter: ["hidden", "class"] });
  }
  var closeBtn = document.getElementById("bm-close");
  if (closeBtn) closeBtn.addEventListener("click", function () {
    if (/^#\/banda\//.test(location.hash)) location.hash = "#continentes";
  });

  /* ---------- Busca avançada ---------- */
  var advPage = 0, advResults = [];
  function pageSize() { return liteOn() ? 12 : 24; } /* modo leve pagina menor */
  function fillSelect(id, options) {
    var el = document.getElementById(id);
    if (!el) return el;
    options.forEach(function (o) {
      var opt = document.createElement("option");
      opt.value = o[0]; opt.textContent = o[1];
      el.appendChild(opt);
    });
    return el;
  }
  fillSelect("adv-genre", GENRES.map(function (g) { return [g.slug, g.label]; }));
  fillSelect("rnd-genre", GENRES.map(function (g) { return [g.slug, g.label]; }));
  fillSelect("adv-cont", Object.keys(CONTS).map(function (k) { return [k, CONTS[k]]; }));
  fillSelect("adv-country", countries.map(function (c) { return [c, c]; }));
  fillSelect("rnd-country", countries.map(function (c) { return [c, c]; }));
  var decades = Array.from(new Set(BANDS.filter(function (b) { return b.year; })
    .map(function (b) { return Math.floor(b.year / 10) * 10; }))).sort();
  fillSelect("adv-decade", decades.map(function (d) { return [String(d), "Anos " + d]; }));
  function setAdvGenre(slug) {
    var el = document.getElementById("adv-genre");
    if (el) el.value = slug;
  }
  function levenshtein(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 99;
    var dp = [];
    for (var i = 0; i <= b.length; i++) dp[i] = [i];
    for (var j = 0; j <= a.length; j++) dp[0][j] = j;
    for (i = 1; i <= b.length; i++) for (j = 1; j <= a.length; j++) {
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + (a[j - 1] === b[i - 1] ? 0 : 1));
    }
    return dp[b.length][a.length];
  }
  function textScore(b, q) {
    if (!q) return 1;
    var hay = norm(b.name + " " + b.country + " " + (b.region || "") + " " + b.tags.join(" "));
    if (hay.indexOf(q) >= 0) return 3;
    var tokens = q.split(/\s+/).filter(Boolean);
    if (tokens.every(function (t) { return hay.indexOf(t) >= 0; })) return 2;
    var nameWords = norm(b.name).split(/[^a-z0-9]+/).filter(Boolean);
    var fuzzy = tokens.every(function (t) {
      return t.length >= 4 && nameWords.some(function (w) { return levenshtein(t, w) <= (t.length > 6 ? 2 : 1); });
    });
    return fuzzy ? 1 : 0;
  }
  function runAdvanced() {
    return window.PortalMetalContinentes.garantirDiscografia().then(function () {
      var q = norm((document.getElementById("adv-q").value || "").trim());
      var genre = document.getElementById("adv-genre").value;
      var cont = document.getElementById("adv-cont").value;
      var country = document.getElementById("adv-country").value;
      var decade = document.getElementById("adv-decade").value;
      var status = document.getElementById("adv-status").value;
      var label = norm((document.getElementById("adv-label").value || "").trim());
      var fDisco = document.getElementById("adv-disco").value;
      var fFull = document.getElementById("adv-full").value;
      var fClips = document.getElementById("adv-clips").value;
      var sort = document.getElementById("adv-sort").value;
      advResults = BANDS.map(function (b) { return { b: b, score: textScore(b, q) }; })
        .filter(function (r) {
          var b = r.b;
          if (!r.score) return false;
          if (genre && !genresOf(b).some(function (g) { return g.slug === genre; })) return false;
          if (cont && b.cont !== cont) return false;
          if (country && b.country !== country) return false;
          if (decade && (!b.year || Math.floor(b.year / 10) * 10 !== Number(decade))) return false;
          if (status) {
            var st = norm(STATUS[b.name] || "");
            if (status === "ativa" && st.indexOf("ativa") < 0) return false;
            if (status === "encerrada" && !/encerrada|inativa|separada/.test(st)) return false;
            if (status === "desconhecida" && st) return false;
          }
          var albums = discoOf(b);
          if (label && !albums.some(function (a) { return norm(a[2]).indexOf(label) >= 0; })) return false;
          if (fDisco === "sim" && !albums.length) return false;
          if (fDisco === "nao" && albums.length) return false;
          if (fFull === "sim" && !hasFull(b)) return false;
          if (fFull === "nao" && hasFull(b)) return false;
          if (fClips === "sim" && !CLIPS[b.name]) return false;
          if (fClips === "nao" && CLIPS[b.name]) return false;
          return true;
        })
        .sort(function (x, y) {
          if (q && y.score !== x.score) return y.score - x.score;
          if (sort === "ano") return (x.b.year || 9999) - (y.b.year || 9999) || x.b.name.localeCompare(y.b.name, "pt-BR");
          if (sort === "albuns") return discoOf(y.b).length - discoOf(x.b).length || x.b.name.localeCompare(y.b.name, "pt-BR");
          return x.b.name.localeCompare(y.b.name, "pt-BR");
        })
        .map(function (r) { return r.b; });
      advPage = 0;
      renderAdvPage();
    });
  }
  function renderAdvPage() {
    var box = document.getElementById("adv-results");
    var count = document.getElementById("adv-count");
    var pager = document.getElementById("adv-pager");
    var total = advResults.length;
    var pages = Math.max(1, Math.ceil(total / pageSize()));
    advPage = Math.min(advPage, pages - 1);
    count.innerHTML = "<b>" + total.toLocaleString("pt-BR") + "</b> banda(s) encontrada(s)" +
      (total ? " — página " + (advPage + 1) + " de " + pages : ". Ajuste os filtros ou limpe a busca.");
    box.innerHTML = advResults.slice(advPage * pageSize(), advPage * pageSize() + pageSize()).map(function (b) {
      var albums = discoOf(b);
      var full = albums.filter(function (a) { return a[3]; }).length;
      return '<article class="adv-card"><button type="button" class="adv-open" data-slug="' + esc(slugOf.get(b)) + '">' +
        '<span class="adv-name">' + flag(CODES[b.country]) + " " + esc(b.name) + "</span>" +
        '<span class="adv-meta">' + esc(b.country) + (b.region ? " · " + esc(b.region) : "") + (b.year ? " · " + b.year : "") + "</span>" +
        '<span class="adv-tags">' + genresOf(b).slice(0, 3).map(function (g) { return '<span class="tagchip">' + esc(g.label) + "</span>"; }).join("") + "</span>" +
        '<span class="adv-meta">' + (albums.length ? albums.length + " álbum(ns) de estúdio · " + full + " com full album" : "discografia ainda não confirmada") +
        (CLIPS[b.name] ? " · " + CLIPS[b.name].length + " clipe(s) oficial(is)" : "") + "</span></button>" +
        '<button type="button" class="adv-fav" data-fav-toggle="' + esc(slugOf.get(b)) + '" aria-pressed="false" aria-label="Favoritar ' + esc(b.name) + '">☆ Favoritar</button></article>';
    }).join("");
    box.querySelectorAll(".adv-open").forEach(function (btn) {
      btn.addEventListener("click", function () { openBandRoute(bySlug[btn.getAttribute("data-slug")]); });
    });
    syncFavButtons();
    pager.innerHTML = pages > 1
      ? '<button type="button" class="btn btn-ghost" id="adv-prev"' + (advPage === 0 ? " disabled" : "") + ">← Anterior</button>" +
        "<span>Página " + (advPage + 1) + " de " + pages + "</span>" +
        '<button type="button" class="btn btn-ghost" id="adv-next"' + (advPage >= pages - 1 ? " disabled" : "") + ">Próxima →</button>"
      : "";
    var prev = document.getElementById("adv-prev"), next = document.getElementById("adv-next");
    if (prev) prev.addEventListener("click", function () { advPage--; renderAdvPage(); });
    if (next) next.addEventListener("click", function () { advPage++; renderAdvPage(); });
  }
  var advForm = document.getElementById("adv-form");
  if (advForm) {
    advForm.addEventListener("submit", function (e) { e.preventDefault(); runAdvanced(); });
    var advDebounce = null;
    advForm.addEventListener("input", function (e) {
      if (e.target.id === "adv-q") updateSuggestions(e.target.value);
      clearTimeout(advDebounce);
      advDebounce = setTimeout(runAdvanced, 350);
    });
    advForm.addEventListener("change", runAdvanced);
    document.getElementById("adv-clear").addEventListener("click", function () {
      advForm.reset(); runAdvanced();
    });
  }
  function updateSuggestions(value) {
    var list = document.getElementById("adv-suggestions");
    var q = norm(value.trim());
    if (!list || q.length < 2) { if (list) list.innerHTML = ""; return; }
    var names = BANDS.filter(function (b) { return norm(b.name).indexOf(q) >= 0; }).slice(0, 8);
    list.innerHTML = names.map(function (b) {
      return '<option value="' + esc(b.name) + '">' + esc(b.country) + "</option>";
    }).join("");
  }

  /* ---------- Descoberta ---------- */
  function bandCardHtml(b, extra) {
    return '<span class="adv-name">' + flag(CODES[b.country]) + " " + esc(b.name) + "</span>" +
      '<span class="adv-meta">' + esc(b.country) + (b.region ? " · " + esc(b.region) : "") + (b.year ? " · formada em " + b.year : "") + "</span>" +
      '<span class="adv-tags">' + genresOf(b).slice(0, 3).map(function (g) { return '<span class="tagchip">' + esc(g.label) + "</span>"; }).join("") + "</span>" +
      (extra || "");
  }
  (function bandOfDay() {
    var box = document.getElementById("banda-do-dia");
    if (!box) return;
    var now = new Date();
    var seedStr = now.getFullYear() + "-" + (now.getMonth() + 1) + "-" + now.getDate();
    var seed = 0;
    for (var i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
    var b = BANDS[seed % BANDS.length];
    box.innerHTML = "<h3>Banda do dia</h3><p class=\"disc-date\">" +
      now.toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long", year: "numeric" }) + "</p>" +
      bandCardHtml(b) +
      '<div class="disc-btns"><button type="button" class="btn btn-red" id="day-open">Abrir a ficha</button>' +
      '<button type="button" class="btn btn-ghost" data-fav-toggle="' + esc(slugOf.get(b)) + '" aria-pressed="false">☆ Favoritar</button></div>';
    document.getElementById("day-open").addEventListener("click", function () { openBandRoute(b); });
    syncFavButtons();
  })();
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
  function on(id, fn) { var el = document.getElementById(id); if (el) el.addEventListener("click", fn); }
  on("rnd-band", function () { openBandRoute(pick(BANDS)); });
  on("rnd-obscure", function () {
    var pool = BANDS.filter(function (b) { return !CLIPS[b.name]; });
    openBandRoute(pick(pool.length ? pool : BANDS));
  });
  on("rnd-by-genre", function () {
    var slug = document.getElementById("rnd-genre").value;
    var pool = BANDS.filter(function (b) { return genresOf(b).some(function (g) { return g.slug === slug; }); });
    if (pool.length) openBandRoute(pick(pool));
  });
  on("rnd-by-country", function () {
    var c = document.getElementById("rnd-country").value;
    var pool = BANDS.filter(function (b) { return b.country === c; });
    if (pool.length) openBandRoute(pick(pool));
  });
  on("rnd-album", function () {
    window.PortalMetalContinentes.garantirDiscografia().then(function () {
      var pool = BANDS.filter(function (b) { return discoOf(b).length; });
      var b = pick(pool);
      openBandRoute(b, pick(discoOf(b))[1]);
    });
  });
  (function decadeRow() {
    var box = document.getElementById("decade-row");
    if (!box) return;
    box.innerHTML = decades.map(function (d) {
      var n = BANDS.filter(function (b) { return b.year && Math.floor(b.year / 10) * 10 === d; }).length;
      return '<button type="button" class="decade-chip" data-decade="' + d + '"><b>Anos ' + d + "</b><small>" +
        n.toLocaleString("pt-BR") + " bandas</small></button>";
    }).join("");
    box.querySelectorAll("[data-decade]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        document.getElementById("adv-decade").value = btn.getAttribute("data-decade");
        document.getElementById("busca-avancada").scrollIntoView({ behavior: scrollBehavior() });
        runAdvanced();
      });
    });
  })();

  /* ---------- Enciclopédia: gêneros ---------- */
  (function genreGrid() {
    var box = document.getElementById("genre-grid");
    if (!box) return;
    box.innerHTML = GENRES.map(function (g) {
      var n = BANDS.filter(function (b) { return genresOf(b).indexOf(g) >= 0; }).length;
      return '<article class="genre-card"><h4>' + esc(g.label) + '</h4><p class="sreg">' +
        n.toLocaleString("pt-BR") + " bandas no portal</p><p>" + esc(g.hist) + "</p>" +
        '<a class="genre-link" href="#/genero/' + g.slug + '">Ver bandas de ' + esc(g.label) + " →</a></article>";
    }).join("");
  })();

  /* ---------- Gravadoras, rankings e qualidade (sob demanda) ---------- */
  var statsDone = false;
  function computeStats() {
    if (statsDone) return;
    statsDone = true;
    window.PortalMetalContinentes.garantirDiscografia().then(function () {
      var albums = 0, full = 0, noLabel = 0, labelCounts = {};
      Object.keys(disco()).forEach(function (k) {
        disco()[k].forEach(function (a) {
          albums++;
          if (a[3]) full++;
          if (a[2]) {
            a[2].split(/[,/]/).map(function (s) { return s.trim(); }).filter(Boolean).forEach(function (l) {
              if (l.length > 2 && l.length < 40) labelCounts[l] = (labelCounts[l] || 0) + 1;
            });
          } else noLabel++;
        });
      });
      var labelBox = document.getElementById("label-grid");
      if (labelBox) {
        var top = Object.entries(labelCounts).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 24);
        labelBox.innerHTML = top.map(function (e) {
          return '<button type="button" class="label-chip" data-label="' + esc(e[0]) + '"><b>' + esc(e[0]) +
            "</b><small>" + e[1].toLocaleString("pt-BR") + " álbuns</small></button>";
        }).join("");
        labelBox.querySelectorAll("[data-label]").forEach(function (btn) {
          btn.addEventListener("click", function () {
            document.getElementById("adv-label").value = btn.getAttribute("data-label");
            document.getElementById("busca-avancada").scrollIntoView({ behavior: scrollBehavior() });
            runAdvanced();
          });
        });
      }
      var rankBox = document.getElementById("rank-grid");
      if (rankBox) {
        function topList(title, entries, fmt) {
          return '<article class="rank-card"><h4>' + esc(title) + "</h4><ol>" +
            entries.map(function (e) { return "<li>" + fmt(e) + "</li>"; }).join("") + "</ol></article>";
        }
        var byCountry = {};
        BANDS.forEach(function (b) { byCountry[b.country] = (byCountry[b.country] || 0) + 1; });
        var byGenre = GENRES.map(function (g) {
          return [g.label, BANDS.filter(function (b) { return genresOf(b).indexOf(g) >= 0; }).length];
        }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8);
        var byDecade = decades.map(function (d) {
          return ["Anos " + d, BANDS.filter(function (b) { return b.year && Math.floor(b.year / 10) * 10 === d; }).length];
        }).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8);
        var mostAlbums = BANDS.map(function (b) { return [b, discoOf(b).length]; })
          .sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8);
        rankBox.innerHTML =
          topList("Países com mais bandas no portal", Object.entries(byCountry).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 8),
            function (e) { return flag(CODES[e[0]]) + " " + esc(e[0]) + " <small>" + e[1].toLocaleString("pt-BR") + " bandas</small>"; }) +
          topList("Gêneros com mais bandas", byGenre,
            function (e) { return esc(e[0]) + " <small>" + e[1].toLocaleString("pt-BR") + " bandas</small>"; }) +
          topList("Décadas de formação", byDecade,
            function (e) { return esc(e[0]) + " <small>" + e[1].toLocaleString("pt-BR") + " bandas</small>"; }) +
          topList("Discografias mais extensas nas fichas", mostAlbums,
            function (e) { return '<button type="button" class="rank-band" data-slug="' + esc(slugOf.get(e[0])) + '">' + esc(e[0].name) + "</button> <small>" + e[1] + " álbuns</small>"; });
        rankBox.querySelectorAll(".rank-band").forEach(function (btn) {
          btn.addEventListener("click", function () { openBandRoute(bySlug[btn.getAttribute("data-slug")]); });
        });
      }
      var qBox = document.getElementById("quality-grid");
      if (qBox) {
        var withDisco = BANDS.filter(function (b) { return discoOf(b).length; }).length;
        var stats = [
          [BANDS.length, "bandas cadastradas em " + countries.length + " países"],
          [albums, "álbuns de estúdio nas fichas"],
          [full, "álbuns com full album incorporado"],
          [albums - full, "álbuns ainda sem full album incorporável"],
          [withDisco, "bandas com discografia confirmada"],
          [BANDS.length - withDisco, "bandas sem discografia confirmada nas fontes"],
          [BANDS.filter(function (b) { return CLIPS[b.name]; }).length, "bandas com videoclipes oficiais cadastrados"],
          [BANDS.filter(function (b) { return !b.region; }).length, "bandas sem cidade/região informada"],
          [BANDS.filter(function (b) { return !b.year; }).length, "bandas sem ano de formação informado"],
          [noLabel, "álbuns sem gravadora confirmada na base"],
          [Object.keys(STATUS).length, "bandas com situação (ativa/encerrada) confirmada"],
          [GENRES.length, "gêneros organizados no portal"]
        ];
        qBox.innerHTML = stats.map(function (s) {
          return '<div class="quality-card"><b>' + s[0].toLocaleString("pt-BR") + "</b><small>" + esc(s[1]) + "</small></div>";
        }).join("") +
        '<p class="bnote quality-note">Lacunas são exibidas, nunca preenchidas com invenção: biografias e fotos vêm da Wikipedia sob demanda, capas do MusicBrainz/Cover Art Archive, e membros, tracklists completas, EPs, demos e ao vivo entram progressivamente conforme a curadoria confirma cada fonte.</p>';
      }
    });
  }
  if ("IntersectionObserver" in window) {
    var statsObserver = new IntersectionObserver(function (entries) {
      if (entries.some(function (e) { return e.isIntersecting; })) { computeStats(); statsObserver.disconnect(); }
    }, { rootMargin: "300px" });
    ["enciclopedia", "dados", "editorial", "qualidade"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) statsObserver.observe(el);
    });
  } else computeStats();

  renderFavs();
  handleRoute();
})();
