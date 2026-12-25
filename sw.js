/* Portal Metal — service worker (PWA).
   Cache versionado do núcleo do portal para funcionar offline após a
   primeira visita: página, CSS, JS (incluindo bandas.js e
   discografia.js), bandeiras e ícones. Vídeos do YouTube e respostas
   de APIs externas (Wikipedia, MusicBrainz/Cover Art Archive, fontes)
   NUNCA são cacheados aqui — seguem direto para a rede.
   Ao publicar uma nova versão do portal, incremente CACHE_VERSION:
   o navegador detecta o sw.js novo, a página avisa "Nova versão
   disponível — recarregar" e a troca só acontece no clique, sem
   interromper a navegação nem o player. */
"use strict";

var CACHE_VERSION = "portal-metal-pwa-v11";
var CACHE_NAME = CACHE_VERSION;

var CORE = [
  "./",
  "./index.html",
  "./404.html",
  "./manifest.webmanifest",
  "assets/css/style.css",
  "assets/js/bandas.js",
  "assets/js/player.js",
  "assets/js/continentes.js",
  "assets/js/main.js",
  "assets/js/pwa.js",
  "assets/js/evolucao.js",
  "assets/js/discografia.js",
  "assets/icons/icon-192.png",
  "assets/icons/icon-512.png",
  "assets/icons/icon-maskable-512.png",
  "assets/icons/apple-touch-icon.png",
  "assets/img/botao-topo.jpg",
  /* Capas locais verificadas (Fear Factory): a fonte externa limita
     o navegador, então a capa mora no site e entra no pré-cache. */
  "assets/img/capas/fear-factory-soul-of-a-new-machine.jpg",
  "assets/img/capas/fear-factory-demanufacture.jpg",
  "assets/img/capas/fear-factory-obsolete.jpg",
  "assets/img/capas/fear-factory-digimortal.jpg",
  "assets/img/capas/fear-factory-archetype.jpg",
  "assets/img/capas/fear-factory-transgression.jpg",
  "assets/img/capas/fear-factory-mechanize.jpg",
  "assets/img/capas/fear-factory-the-industrialist.jpg",
  "assets/img/capas/fear-factory-genexus.jpg",
  "assets/img/capas/fear-factory-aggression-continuum.jpg"
];

/* Bandeiras nacionais usadas no portal (assets/img/flags/). */
var FLAGS = [
  "ad.svg", "al.svg", "am.svg", "ao.svg", "ar.svg", "at.svg", "au.svg", "az.svg",
  "ba.svg", "bd.svg", "be.svg", "bg.svg", "bo.svg", "br.svg", "bw.svg", "by.svg",
  "ca.svg", "ch.svg", "cl.svg", "cn.svg", "co.svg", "cr.svg", "cu.svg", "cy.svg",
  "cz.svg", "de.svg", "dk.svg", "dz.svg", "ec.svg", "ee.svg", "eg.svg", "es.svg",
  "fi.svg", "fo.svg", "fr.svg", "gb.svg", "ge.svg", "gr.svg", "gy.svg", "hk.svg",
  "hr.svg", "hu.svg", "id.svg", "ie.svg", "il.svg", "in.svg", "iq.svg", "ir.svg",
  "is.svg", "it.svg", "jo.svg", "jp.svg", "ke.svg", "kg.svg", "kr.svg", "kz.svg",
  "lb.svg", "li.svg", "lk.svg", "lt.svg", "lu.svg", "lv.svg", "md.svg", "me.svg",
  "mg.svg", "mn.svg", "mt.svg", "mx.svg", "my.svg", "nl.svg", "no.svg", "np.svg",
  "nz.svg", "pe.svg", "ph.svg", "pk.svg", "pl.svg", "pr.svg", "pt.svg", "py.svg",
  "ro.svg", "rs.svg", "ru.svg", "sa.svg", "se.svg", "sg.svg", "si.svg", "sk.svg",
  "sv.svg", "tg.svg", "th.svg", "tn.svg", "tr.svg", "tw.svg", "ua.svg", "us.svg",
  "uy.svg", "ve.svg", "vn.svg", "za.svg"
].map(function (name) { return "assets/img/flags/" + name; });

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      /* Núcleo: precisa entrar inteiro para o offline ser confiável. */
      return cache.addAll(CORE).then(function () {
        /* Bandeiras: melhor esforço, uma a uma — se uma falhar, a
           instalação não cai e ela entra no cache ao ser exibida. */
        return Promise.all(FLAGS.map(function (url) {
          return cache.add(url).catch(function () { /* entra depois, sob demanda */ });
        }));
      });
    })
  );
  /* Sem skipWaiting aqui: a nova versão espera o clique em
     "Recarregar" no aviso da página (mensagem SKIP_WAITING). */
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (key) {
        if (key.indexOf("portal-metal-") === 0 && key !== CACHE_NAME) return caches.delete(key);
        return null;
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

function isStaticAsset(url) {
  return /\.(?:css|js|png|jpe?g|webp|svg|ico|webmanifest)$/i.test(url.pathname);
}

self.addEventListener("fetch", function (event) {
  var request = event.request;
  if (request.method !== "GET") return;
  var url;
  try { url = new URL(request.url); } catch (err) { return; }
  /* Só o próprio portal: YouTube, Wikipedia, MusicBrainz, Archive.org
     e fontes externas vão direto para a rede, sem cache. */
  if (url.origin !== self.location.origin) return;
  if (request.headers && request.headers.get("range")) return;

  /* Navegações: rede primeiro (versão sempre fresca online); sem rede,
     entrega o index em cache — inclusive nos links limpos
     /banda/<slug>, que a página converte para a rota interna. */
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(function (response) {
        if (response && response.ok) {
          var copy = response.clone();
          caches.open(CACHE_NAME).then(function (cache) {
            /* Só a raiz atualiza o index guardado; respostas de rotas
               limpas (404.html) não sobrescrevem a página principal. */
            var scopePath = new URL(self.registration.scope).pathname;
            if (url.pathname === scopePath || url.pathname === scopePath + "index.html") {
              cache.put("./index.html", copy);
            }
          }).catch(function () { /* cache cheio não quebra a navegação */ });
        }
        return response;
      }).catch(function () {
        return caches.match("./index.html", { ignoreSearch: true }).then(function (cached) {
          return cached || caches.match("./", { ignoreSearch: true });
        });
      })
    );
    return;
  }

  /* Assets estáticos do portal: cache primeiro (são versionados pelo
     CACHE_VERSION); o que faltar busca na rede e guarda para a
     próxima visita (ex.: fotos das bandas em destaque). */
  if (isStaticAsset(url)) {
    event.respondWith(
      caches.match(request, { ignoreSearch: true }).then(function (cached) {
        if (cached) return cached;
        return fetch(request).then(function (response) {
          if (response && response.ok) {
            var copy = response.clone();
            caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); })
              .catch(function () { /* sem cache, a resposta segue igual */ });
          }
          return response;
        });
      })
    );
    return;
  }

  /* Demais pedidos do próprio domínio (sitemap, robots etc.):
     rede primeiro, cache como reserva. */
  event.respondWith(
    fetch(request).then(function (response) {
      if (response && response.ok) {
        var copy = response.clone();
        caches.open(CACHE_NAME).then(function (cache) { cache.put(request, copy); })
          .catch(function () { /* idem */ });
      }
      return response;
    }).catch(function () { return caches.match(request, { ignoreSearch: true }); })
  );
});
