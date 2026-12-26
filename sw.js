// Service worker do app: guarda as partes do app para abrir rápido e sem internet. Dados (Supabase) nunca ficam no cache.
const VERSAO = "painel-2026-12-26-33c";
const ID_DAS_PARTES = "my3pvj03fi14"; // trocado pelo build.mjs a cada build: qualquer build novo muda este arquivo e o navegador instala a versão nova
const TELAS = ["./", "index.html", "css/app.css", "css/painel.css", "css/fontes.css", "js/abertura.js", "js/painel.js", "js/vendor/supabase-2.121.0.js", "img/logo-simbolo.webp", "img/logo-simbolo-180.webp", "img/favicon.png", "img/icone-192.png", "img/kasofy-icone.svg", "img/kasofy-logo-escuro.svg", "img/kasofy-logo-claro.svg", "img/kasofy-k.svg", "img/kasofy-icone-32.png", "img/kasofy-icone-192.png", "manifest.webmanifest", "honorarios.html", "js/honorarios-pacote.js", // v27: honorarios.html só redireciona para Indicadores > Honorários
  "img/google-g.svg", "img/apple-touch-icon.png", "img/fundo-conversa.svg", /* v28: papel de parede da conversa (Atendimento) */
  "fonts/manrope-400-normal-latin.woff2", "fonts/cinzel-400-normal-latin.woff2", "fonts/cormorant-garamond-600-normal-latin.woff2", "fonts/cormorant-garamond-500-italic-latin.woff2", // v31: as fontes do css/fontes.css (latin; a latin-ext no primeiro uso)
  // v26: os geradores de PDF e do Word e o leitor de documentos (js/vendor/ocr e js/vendor/pdf, ~7 MB) não entram: guardados no primeiro uso.
];
// v31 (25/12/2026, "demora de aparecer a parte inicial"): antes tudo ia à rede a cada abertura (no-cache: index, CSS e os 2,7 MB do app
// conferidos no servidor) e só usava o guardado sem internet. Agora:
// - abertura (navegação para o app): na hora, do cache desta versão; a versão nova chega pelo próprio sw.js (o build muda ID_DAS_PARTES),
//   que instala as partes novas TODAS juntas; o app recarrega sozinho quando dá (js/app.js, controllerchange). As partes de duas versões
//   nunca se misturam (index de uma com o app de outra);
// - partes do app: do cache desta versão; o que não está na lista (geradores de PDF, leitor de documentos) vai à rede e fica guardado;
// - sem internet: o que houver em qualquer versão guardada.
const limpa = (r) => (r.redirected ? new Response(r.body, { status: r.status, statusText: r.statusText, headers: r.headers }) : r);
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSAO + "-" + ID_DAS_PARTES).then((c) => Promise.all(TELAS.map((t) => fetch(t, { cache: "no-cache" }).then((r) => { if (!r.ok) throw new Error("falhou " + t); return c.put(t, limpa(r)); })))).then(() => self.skipWaiting())); });
// guarda a versão atual e a anterior (uma aba aberta antes da troca ainda acha as partes dela sem internet); apaga as mais velhas
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => { const atual = VERSAO + "-" + ID_DAS_PARTES, outras = ks.filter((k) => k !== atual); return Promise.all(outras.slice(0, -1).map((k) => caches.delete(k))); }).then(() => self.clients.claim())); });
const ATUAL = () => caches.open(VERSAO + "-" + ID_DAS_PARTES);
const ehAbertura = (u) => u.pathname === new URL("./", self.registration.scope).pathname || u.pathname.endsWith("/index.html");
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return; // Supabase e Google passam direto
  // Portal do cliente: sempre direto da rede, nunca no cache (o link do cliente leva token e a página não pode ficar velha)
  if (/\/portal(\.html)?$|portal-pacote\.js$|portal\.css$/.test(u.pathname)) return;
  // v32a: Estado do sistema (página pública /status): sempre da rede, para nunca mostrar estado velho
  if (/\/status(\.html)?$|status-pacote\.js$|status\.css$/.test(u.pathname)) return;
  if (e.request.mode === "navigate") {
    // Endereço limpo: o Cloudflare Pages tira o ".html" (308); navegação não aceita resposta redirecionada vinda do service worker.
    const daRede = () => fetch(new Request(u.href, { cache: "no-cache", credentials: "same-origin" })).then((r) => (r.redirected ? Response.redirect(r.url, 302) : r));
    e.respondWith((async () => {
      if (ehAbertura(u)) { const c = await (await ATUAL()).match("index.html"); if (c) return c; }
      try { return await daRede(); } catch { return (await caches.match(e.request, { ignoreSearch: true })) || caches.match("index.html"); }
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await ATUAL(), guardada = await c.match(e.request);
    if (guardada) return guardada;
    try {
      const r = await fetch(new Request(e.request, { cache: "no-cache" }));
      if (r.ok && !r.redirected) c.put(e.request, r.clone()).catch(() => {});
      return r;
    } catch (err) { const velha = await caches.match(e.request); if (velha) return velha; throw err; }
  })());
});

// ---------- Notificações (v28, sql/130 + Edge Function "push") ----------
// O servidor manda só {t, c, u, g}: título, corpo, endereço "#/..." do app e etiqueta (mesma etiqueta substitui a anterior). Nada de
// texto de mensagem, documento ou CPF. Não mexe no cache acima. Tocar na notificação abre (ou traz para frente) o app na tela certa.
const ENDERECO_OK = /^#\/[A-Za-z0-9/_?=&.-]*$/;
const enderecoDe = (d, tag) => {
  if (d && typeof d.u === "string" && ENDERECO_OK.test(d.u)) return d.u;
  const m = /^zap-([0-9a-f-]{36})$/i.exec(String(tag || "")); // aviso da aba aberta (tela-atendimento.js) usa a etiqueta zap-<conversa>
  return m ? "#/atendimento/" + m[1] : "#/painel";
};
self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch { d = {}; }
  const tag = String(d.g || "painel").slice(0, 64);
  e.waitUntil(self.registration.showNotification(String(d.t || "Kasofy").slice(0, 120), {
    body: String(d.c || "").slice(0, 240), tag, renotify: true, lang: "pt-BR",
    icon: "img/kasofy-icone-192.png", badge: "img/kasofy-icone-32.png", data: { u: enderecoDe(d, tag) },
  }));
});
self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const u = enderecoDe(e.notification.data, e.notification.tag);
  const base = self.registration.scope; // termina em "/" (raiz do app ou /painel/)
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((lista) => {
    const aberta = lista.find((c) => c.url.startsWith(base));
    if (aberta) {
      aberta.postMessage({ tipo: "painel-abrir", u }); // js/tela-push.js troca o endereço sem recarregar
      return aberta.focus();
    }
    return self.clients.openWindow(base + u);
  }));
});
